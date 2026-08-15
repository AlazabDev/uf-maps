
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import React, { useCallback, useState, useEffect } from 'react';

import ControlTray from './components/ControlTray';
import ErrorScreen from './components/ErrorScreen';
import StreamingConsole from './components/streaming-console/StreamingConsole';
import PopUp from './components/popup/PopUp';
import Sidebar from './components/Sidebar';
import { LiveAPIProvider, useLiveAPIContext } from './contexts/LiveAPIContext';
// Correctly import APIProvider as a named export.
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import { Map3D, Map3DCameraProps } from './components/map-3d';
import { useMapStore, useUI, useSettings, useLogStore } from './lib/state';
import { MapController } from './lib/map-controller';
import { UberFixHeader } from './components/UberFixHeader';
import { UberFixDashboard } from './components/UberFixDashboard';

// Key for Gemini Live sessions and Maps Grounding intelligence (the "Agent")
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
if (!GEMINI_API_KEY) {
  console.warn('Warning: GEMINI_API_KEY is missing. Gemini Live will not connect.');
}

const INITIAL_VIEW_PROPS = {
  center: {
    lat: 30.0074,
    lng: 31.2583,
    altitude: 800
  },
  range: 25000,
  heading: 0,
  tilt: 45,
  roll: 0
};

// Padding is used to ensure map content is centered properly inside the map view.
const PADDING: [number, number, number, number] = [0.18, 0.18, 0.18, 0.18];

/**
 * The main application component. It serves as the primary view controller,
 * orchestrating the layout of UI components and reacting to global state changes
 * to update the 3D map.
 */
function AppComponent() {
  const [map, setMap] = useState<google.maps.maps3d.Map3DElement | null>(null);
  const placesLib = useMapsLibrary('places');
  const geocodingLib = useMapsLibrary('geocoding');
  const [geocoder, setGeocoder] = useState<google.maps.Geocoder | null>(null);
  const [viewProps, setViewProps] = useState(INITIAL_VIEW_PROPS);
  // Subscribe to marker and camera state from the global Zustand store.
  const { markers, cameraTarget, setCameraTarget, preventAutoFrame, routePolyline } = useMapStore();
  const { isSidebarOpen } = useUI();

  const maps3dLib = useMapsLibrary('maps3d');
  const elevationLib = useMapsLibrary('elevation');
  const [controller, setController] = useState<MapController | null>(null);

  const [showPopUp, setShowPopUp] = useState(true);

  // Effect: Instantiate the Geocoder once the library is loaded.
  useEffect(() => {
    if (geocodingLib) {
      setGeocoder(new geocodingLib.Geocoder());
    }
  }, [geocodingLib]);

  // Effect: Reset provider setting to Gemini Enterprise (Vertex AI) - Default on application start.
  useEffect(() => {
    const { setUseCustomCredentials, setUseVertexAI, setUseCustomGcp } = useSettings.getState();
    setUseCustomCredentials(false);
    setUseVertexAI(true);
    setUseCustomGcp(false);
  }, []);

  // Effect: Instantiate the MapController.
  useEffect(() => {
    if (map && maps3dLib && elevationLib) {
      setController(new MapController({
        map,
        maps3dLib,
        elevationLib,
      }));
    } else {
      setController(null);
    }
  }, [map, maps3dLib, elevationLib]);

  const handleClosePopUp = () => {
    setShowPopUp(false);
  };

  useEffect(() => {
    if (map) {
      const banner = document.querySelector(
        '.vAygCK-api-load-alpha-banner',
      ) as HTMLElement;
      if (banner) {
        banner.style.display = 'none';
      }
    }
  }, [map]);

  // Effect: Reactively render markers and routes on the map.
  useEffect(() => {
    if (!controller) return;

    controller.clearMap();

    if (markers.length > 0) {
      controller.addMarkers(markers);
    }

    if (routePolyline && routePolyline.length > 0) {
      controller.addRoutePolyline(routePolyline);
    }

    // Combine all points from markers and polylines for framing
    const markerPositions = markers.map(m => m.position);
    const polylinePositions = routePolyline ? routePolyline.map(p => ({ lat: p.lat, lng: p.lng })) : [];
    const allEntities = [...markerPositions, ...polylinePositions].map(p => ({ position: p }));

    if (allEntities.length > 0 && (!preventAutoFrame || (routePolyline && routePolyline.length > 0))) {
      controller.frameEntities(allEntities, PADDING);
    }
  }, [controller, markers, routePolyline, preventAutoFrame]);

  // Effect: Reactively handle direct camera movement requests.
  useEffect(() => {
    if (cameraTarget && controller) {
      controller.flyTo(cameraTarget);
      // Reset the target so it doesn't re-trigger on re-renders
      setCameraTarget(null);
      // After a direct camera flight, reset the auto-frame prevention flag
      useMapStore.getState().setPreventAutoFrame(false);
    }
  }, [cameraTarget, controller, setCameraTarget]);

  const handleCameraChange = useCallback((props: Map3DCameraProps) => {
    setViewProps(oldProps => ({ ...oldProps, ...props }));
  }, []);

  const [mapMode, setMapMode] = useState<'ROADMAP' | 'SATELLITE' | 'HYBRID'>('ROADMAP');

  const { customGeminiApiKey } = useSettings();
  const activeGeminiApiKey = customGeminiApiKey || GEMINI_API_KEY;

  return (
    <LiveAPIProvider
      apiKey={activeGeminiApiKey}
      map={map}
      placesLib={placesLib}
      elevationLib={elevationLib}
      geocoder={geocoder}
      padding={PADDING}
    >
      <ErrorScreen />
      <Sidebar />
      {showPopUp && <PopUp onClose={handleClosePopUp} />}
      <div className="uberfix-app-layout">
        <UberFixHeader />
        <UberFixDashboard />
        <div className={`streaming-console ${isSidebarOpen ? 'sidebar-open' : ''}`}>
          <div className="console-panel">
            <StreamingConsole />
            <ControlTray />
          </div>
          <div className="map-panel">
            <Map3D
              ref={element => setMap(element ?? null)}
              onCameraChange={handleCameraChange}
              mode={mapMode}
              mapId="DEMO_MAP_ID"
              {...viewProps}>
            </Map3D>
            <div className="map-mode-control">
              <select
                value={mapMode}
                onChange={(e) => setMapMode(e.target.value as 'ROADMAP' | 'SATELLITE' | 'HYBRID')}
                aria-label="Change map mode"
                className="map-mode-select"
              >
                <option value="ROADMAP">Roadmap</option>
                <option value="SATELLITE">Satellite</option>
                <option value="HYBRID">Hybrid</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </LiveAPIProvider>
  );
}


/**
 * Main application component that provides a real-time streaming interface for Gemini Live.
 * Manages voice and text session state and handles map layout/APIs.
 */
function App() {
  const { customGoogleMapsApiKey, theme } = useSettings();
  const mapsApiKey = customGoogleMapsApiKey || process.env.GOOGLE_MAPS_API_KEY || '';

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  }, [theme]);

  return (
    <div className="App">
      <APIProvider
        version={'alpha'}
        apiKey={mapsApiKey}
        libraries={['places', 'routes', 'maps3d']}
        solutionChannel={"gmp_aistudio_itineraryapplet_v1.0.0"}>
        <AppComponent />
      </APIProvider>

    </div>
  );
}

export default App;
