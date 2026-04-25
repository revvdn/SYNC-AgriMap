# Data Flow - SYNC-AgriMap

## 1. Data Initialization
Currently, the application uses a mock GeoJSON dataset (`soloGeoJSON`) located in `src/components/MapContainer.jsx`. This dataset contains:
- **Geometry**: Polygon coordinates for Surakarta districts.
- **Properties**: Environmental metrics (N, P, K, Temperature, Humidity).

## 2. State Propagation
The data flow follows a unidirectional pattern:

```mermaid
graph TD
    A[App.jsx] -->|activeLayer| B[Sidebar.jsx]
    A -->|activeLayer, selectedCell| C[MapContainer.jsx]
    A -->|selectedCell| D[PopupCard.jsx]
    B -->|setActiveLayer| A
    C -->|onCellSelect| A
```

1. **User Interaction**: User selects a layer in the `Sidebar` or clicks a district in the `MapContainer`.
2. **State Update**: The `App` component's state is updated via `setActiveLayer` or `setSelectedCell`.
3. **Re-rendering**: All children receive the new state via props.
4. **Logic Execution**: 
   - `MapContainer` recalculates polygon colors based on the new `activeLayer`.
   - `PopupCard` recalculates suitability scores when a new `selectedCell` is received.

## 3. Analysis Logic
When a user clicks a district, the `MapContainer` executes the `calculateSuitability` function:
- **Input**: District properties (N, P, K, Temp, Humidity).
- **Weighting**:
  - Nitrogen: 25%
  - Phosphorus: 25%
  - Potassium: 25%
  - Temperature: 15%
  - Humidity: 10%
- **Output**: Suitability Score + Crop Recommendation.

## 4. Future API Integration
The architecture is ready to swap the mock GeoJSON for a real API call:
1. `App.jsx` would use a `useEffect` hook to fetch data from an endpoint.
2. The fetched data would be passed down to `MapContainer` instead of the local mock.
