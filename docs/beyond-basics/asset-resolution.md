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
# Exercise: Trace Asset Resolution

A texture opens on one workstation and disappears on another. You'll trace {term}`asset resolution <Asset Resolution>` with the default resolver, then diagnose a plug-in that the host discovers but cannot load.

## Follow an asset path to its bytes

A scene description layer can contain several kinds of asset paths. Start with the [asset structure guidance](https://docs.omniverse.nvidia.com/usd/latest/learn-openusd/independent/asset-structure-principles.html) and the [ArResolver API](https://openusd.org/release/api/class_ar_resolver.html). Separate these steps when collecting diagnostics.

1. **Create an identifier.** `Sdf.ComputeAssetPathRelativeToLayer` uses the authoring {term}`layer <Layer>` to anchor a path through the resolver's identifier rules. A resolver implementation customizes `_CreateIdentifier`.
2. **Resolve it.** `Resolve` locates the asset under the current resolver context. A custom resolver implements `_Resolve`. An empty resolved path signals a failed lookup.
3. **Open it.** `OpenAsset` asks the resolver for access to the bytes at a resolved path through `_OpenAsset`. A resolver can provide file-backed or in-memory bytes.

For USD layers, an `SdfFileFormat` plug-in interprets the encoded scene data and populates the layer. Use a resolver for mapping a studio identifier to a location and opening the asset. Implement a file format to read a new scene encoding. A rendering scene index processes scene data further downstream.

## Compare anchored and search paths

Use OpenUSD 25.11 with its default resolver. The scene directory contains no texture. Only the fallback library contains `textures/t.png`. Predict the result for each spelling before running the cell. Start in a clean working directory so a local `textures/t.png` cannot shadow the library.

```{code-cell}
:test-tags: [resolver-search]

from pathlib import Path
from tempfile import TemporaryDirectory

from pxr import Ar, Sdf

resolver = Ar.GetResolver()
with TemporaryDirectory() as folder:
    scene = Path(folder) / "scene"
    library = Path(folder) / "library"
    scene.mkdir()
    (library / "textures").mkdir(parents=True)
    texture = library / "textures/t.png"
    # A marker lets us check which bytes we opened without decoding an image.
    texture.write_bytes(b"library marker")
    layer = Sdf.Layer.CreateNew(str(scene / "root.usda"))
    context = Ar.DefaultResolverContext([str(library)])
    found = {}
    with Ar.ResolverContextBinder(context):
        for path in ("./textures/t.png", "textures/t.png"):
            identifier = Sdf.ComputeAssetPathRelativeToLayer(layer, path)
            resolved = resolver.Resolve(identifier)
            found[path] = bool(resolved)
            print(path, "->", identifier, "->", resolved or "missing")
            if resolved:
                assert Path(str(resolved)).samefile(texture)
                asset = resolver.OpenAsset(resolved)
                assert asset.GetBuffer() == b"library marker"
    assert found == {"./textures/t.png": False, "textures/t.png": True}
```

`./` anchors the first path to the layer's directory. With no file there, the default resolver can fall back to a search path for the bare spelling. Custom resolvers can implement different policies. Try putting a second copy beside the scene under `scene/textures/`. Predict how the identifiers and the two checks must change.

## Diagnose a plug-in that fails to load

Your host finds the resolver's `plugInfo.json` and reports the registered type. A fresh process fails to load the library with an unresolved C++ symbol. Compare these illustrative Linux build records before changing any search paths.

| Build setting | Host | Resolver plug-in |
| --- | --- | --- |
| OpenUSD release | 25.11 | 25.11 |
| Compiler | GCC 12 | GCC 13 |
| libstdc++ ABI (`_GLIBCXX_USE_CXX11_ABI`) | 1 | 0 |
| OpenUSD libraries | Shared, per component | Monolithic |

1. Mark the settings you would check against the host's build manifest. Which one can change the names of symbols involving `std::string`?
2. Use the [OpenUSD build guide](https://github.com/PixarAnimationStudios/OpenUSD/blob/release/BUILDING.md#building-with-cmake) and [PlugRegistry](https://openusd.org/release/api/class_plug_registry.html) to separate discovery from loading. Record the actual library locations the loader used.
3. Propose a rebuild and a minimal test that exercises the plug-in after it loads.

:::{admonition} Check your diagnosis
:class: dropdown

Matching release numbers alone cannot establish binary compatibility. The libstdc++ ABI setting can change exported C++ symbol names. Different compiler versions alone do not prove an incompatibility. Check the missing symbol and linked libraries, then rebuild against the host's headers and libraries with compatible compiler, ABI and linking settings. Check the USD namespace and dependency versions as well.

Restart the host, confirm discovery, explicitly load the registered plug-in and capture loader errors. Finally, resolve a known studio identifier, open its bytes and verify the expected revision. Registration by itself only proves that the metadata was found.
:::

## Key Takeaways

- Record the authored path, identifier, context and resolved path separately.
- Identify which component failed before changing resolver code, file parsing or plug-in build settings.
