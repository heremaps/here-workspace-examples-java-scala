/*
 * Copyright (C) 2017-2026 HERE Europe B.V.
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
 *
 * SPDX-License-Identifier: Apache-2.0
 * License-Filename: LICENSE
 */

/**
 * GeoJSON rendering plugin for the pedestrian topologies Geometry message.
 * Renders every Polyline of a partition as a GeoJSON LineString feature.
 */
(() => {
  "use strict";

  const toFeature = (polyline) => {
    const lineString = polyline.lineString || polyline.line_string || {};
    const points = lineString.point || [];
    return {
      type: "Feature",
      geometry: {
        type: "LineString",
        coordinates: points.map((p) => [p.longitude, p.latitude]),
      },
      properties: {
        tooltip: polyline.identifier,
        identifier: polyline.identifier,
      },
    };
  };

  return {
    getGeoJSON: (params) => {
      const data = params.decodeResult.data || {};
      const polylines = data.polyLine || data.poly_line || [];
      const features = polylines
        .map(toFeature)
        .filter((feature) => feature.geometry.coordinates.length > 1);

      return {
        contentType: "application/vnd.geo+json; charset=utf-8",
        body: {
          type: "FeatureCollection",
          features: features,
        },
      };
    },
  };
})();
