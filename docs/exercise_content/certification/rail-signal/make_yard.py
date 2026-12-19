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

"""Create a fresh rail yard practice scene under the working directory."""

from pathlib import Path
from tempfile import mkdtemp


def make_yard():
    yard = Path(mkdtemp(prefix="yard-", dir=Path.cwd()))
    parts = yard / "parts"
    parts.mkdir()
    (parts / "calibration.txt").write_text("Revision 7\n")
    (yard / "notes.txt").write_text("Both signals use the same calibration.\n")
    (yard / "yard.usda").write_text('''#usda 1.0
(
    defaultPrim = "Yard"
    metersPerUnit = 0.001
    upAxis = "Z"
)
def Xform "Yard"
{
    custom asset notes = @./notes.txt@
    custom asset calibration = @./parts/calibration.txt@

    def Xform "East" (prepend references = @./parts/signal.usda@)
    {
    }
    def Xform "West" (prepend references = @./parts/signal.usda@ (offset = 3; scale = 2))
    {
        double3 xformOp:translate = (3000, 0, 0)
        uniform token[] xformOpOrder = ["xformOp:translate"]
    }
}
''')
    (parts / "signal.usda").write_text('''#usda 1.0
(
    defaultPrim = "Signal"
    metersPerUnit = 0.001
    upAxis = "Z"
)
def Xform "Signal" (
    prepend payload = @./mast.usda@
    prepend variantSets = "lens"
    variants = { string lens = "amber" }
)
{
    custom timecode nextFlash.timeSamples = { 5: 9 }
    custom double voltage.timeSamples = { 5: 24 }
    variantSet "lens" = {
        "amber" {
            custom token lensColor = "amber"
        }
        "green" {
            custom token lensColor = "green"
        }
    }
}
''')
    (parts / "mast.usda").write_text('''#usda 1.0
(
    defaultPrim = "Assembly"
    metersPerUnit = 0.001
    upAxis = "Z"
)
def Xform "Assembly"
{
    def Mesh "Sign"
    {
        point3f[] points = [(0, 0, 0), (400, 0, 0), (400, 0, 1500), (0, 0, 1500)]
        int[] faceVertexCounts = [3, 3]
        int[] faceVertexIndices = [0, 1, 2, 0, 2, 3]
        float3[] extent = [(0, 0, 0), (400, 0, 1000)]
        uniform token subdivisionScheme = "none"
    }
}
''')
    return yard / "yard.usda"


if __name__ == "__main__":
    print(make_yard())
