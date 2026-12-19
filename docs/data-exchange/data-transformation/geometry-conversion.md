---
# SPDX-FileCopyrightText: Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
# SPDX-License-Identifier: Apache-2.0
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
# http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

jupytext:
  text_representation:
    extension: .md
    format_name: myst
    format_version: 0.13
    jupytext_version: 1.17.2
kernelspec:
  display_name: Python 3 (ipykernel)
  language: python
  name: python3
---
# Exercise: Convert Geometry for glTF

You're exporting a Z-up column and its textured label. Check the physical dimensions, lighting directions and UV seam before handing the model to a glTF viewer. These examples use OpenUSD 25.11 and focus on the data an exporter must produce.

## Convert units and axes together

The source declares 0.01 meters per unit. Its base is at the origin and its tip is at `(0, 0, 200)`. Predict the tip in the right-handed, Y-up, meter-based coordinate system in [glTF 2.0, section 3.4](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#coordinate-system-and-units).

```{code-cell}
:test-tags: [convert-axes]

from pxr import Gf, Usd, UsdGeom

stage = Usd.Stage.CreateInMemory()
UsdGeom.SetStageMetersPerUnit(stage, 0.01)
UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.z)
meters = UsdGeom.GetStageMetersPerUnit(stage)


def convert_point(point):
    # Rotate -90 degrees around X. The old +Y becomes -Z.
    x, y, z = point
    return Gf.Vec3d(x, z, -y) * meters


tip = convert_point((0, 0, 200))
print("Tip in meters:", tip)
assert tip == Gf.Vec3d(0, 2, 0)
assert convert_point((0, 100, 0)) == Gf.Vec3d(0, 0, -1)
```

Swapping Y and Z alone would reverse handedness. Changing stage metadata alone leaves the coordinate values untouched. This example bakes the conversion into positions. Avoid applying the same conversion again on a parent transform.

## Check a normal after scaling

A bracket has a sloping face. Stretch the bracket along X and predict whether transforming its normal like a tangent keeps them perpendicular. Compare the dot products. For the derivation, read [GPU Gems, chapter 42, on transforming normals](https://developer.nvidia.com/gpugems/gpugems/part-vi-beyond-triangles/chapter-42-deformers).

```{code-cell}
:test-tags: [convert-normal]

from pxr import Gf

scale = Gf.Matrix4d().SetScale(Gf.Vec3d(2, 1, 1))
tangent = scale.TransformDir(Gf.Vec3d(1, -1, 0))
source_normal = Gf.Vec3d(1, 1, 0)
naive = scale.TransformDir(source_normal).GetNormalized()
normal_matrix = scale.GetInverse().GetTranspose()
normal = normal_matrix.TransformDir(source_normal).GetNormalized()
print("Dot products:", Gf.Dot(tangent, naive), Gf.Dot(tangent, normal))
assert abs(Gf.Dot(tangent, naive)) > 0.1
assert abs(Gf.Dot(tangent, normal)) < 1e-6
```

For an invertible linear transform, the inverse transpose preserves the normal's perpendicularity to the transformed surface. Normalize the result to unit length. A zero scale makes this inverse undefined.

## Preserve a UV seam

Two triangles share positions 0 and 2. The `st` {term}`primvar <Primvar>` is **unindexed** and `faceVarying`, so it has one UV value per face corner. The mesh still has face vertex indices. The two uses of position 0 have different UVs.

A glTF primitive uses one index for all vertex attributes. Read [glTF 2.0, section 3.7.2.1](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#meshes-overview). How many records do you need if only position and UV vary?

```{code-cell}
:test-tags: [convert-seam]

from pxr import Sdf, Usd, UsdGeom

label_stage = Usd.Stage.CreateInMemory()
mesh = UsdGeom.Mesh.Define(label_stage, "/Label")
points = mesh.CreatePointsAttr([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)]).Get()
counts = mesh.CreateFaceVertexCountsAttr([3, 3]).Get()
indices = mesh.CreateFaceVertexIndicesAttr([0, 1, 2, 0, 2, 3]).Get()
valid, reason = UsdGeom.Mesh.ValidateTopology(indices, counts, len(points))
assert valid, reason

st = UsdGeom.PrimvarsAPI(mesh).CreatePrimvar(
    "st", Sdf.ValueTypeNames.TexCoord2fArray, UsdGeom.Tokens.faceVarying
)
st.Set([(0, 0), (1, 0), (1, 1), (0.5, 0), (1, 1), (0, 1)])
uvs = st.Get()
assert not st.IsIndexed() and len(uvs) == sum(counts)

lookup = {}
vertices = []
triangles = []
for index, uv in zip(indices, uvs):
    key = (index, tuple(uv))
    if key not in lookup:
        lookup[key] = len(vertices)
        vertices.append((points[index], uv))
    triangles.append(lookup[key])

print("Vertex count:", len(vertices), "Indices:", triangles)
assert len(vertices) == 5
assert triangles == [0, 1, 2, 3, 2, 4]
```

Position 2 reuses its UV, so it can reuse its exported index. Position 0 needs two records. Try changing the fourth UV to `(0, 0)` and predict both results before updating the assertions. In a complete exporter, include any varying normals, colors and other vertex attributes in the key.

## Key Takeaways

- Test the conversion with a known length and a second direction.
- Check a transformed normal against a surface tangent.
- Count distinct combinations of vertex attributes. [ValidateTopology](https://openusd.org/release/api/class_usd_geom_mesh.html) checks counts and point indices. Check primvar cardinality separately.
