---
tags:
  - Machining
  - Fabrication
  - Turning
---
# Weight Rack Pin

!!! tip "Summary"
    I designed and machined a custom part using scrap metal and available equipment, creating a practical solution without the need to purchase specialized, commercial gear.

<model-viewer
  class="cad-viewer"
  src="/assets/models/resistance-band-pin.glb"
  alt="Interactive 3D CAD model of the custom machined 6061 aluminum weight rack pin"
  auto-rotate
  auto-rotate-delay="1000"
  camera-controls
  camera-orbit="45deg 55deg auto"
  shadow-intensity="1.5"
  shadow-softness="1"
  exposure="1.2">
</model-viewer>
<p class="cad-caption">Interactive 3D CAD model — drag to rotate, scroll or pinch to zoom.</p>

<script>
  (() => {
    const viewer = document.querySelector('model-viewer');
    if (!viewer) return;
    viewer.addEventListener('load', (event) => {
      const material = event.target.model?.materials?.[0];
      if (!material) return;
      // Set color to a metallic steel look
      material.pbrMetallicRoughness.setBaseColorFactor([0.5, 0.5, 0.5, 1.0]);
      material.pbrMetallicRoughness.setMetallicFactor(0.8);
      material.pbrMetallicRoughness.setRoughnessFactor(0.3);
    });
  })();
</script>

## The Design
Rather than purchasing a specialized wall-mounted track for resistance bands, I custom-machined a pin to fit the existing holes in my power rack.

## Manufacturing Details
Lathe: I turned 6061 aluminum round stock to precisely fit the power rack holes, leaving a flange on the end to act as a physical stop. Drilled and tapped both ends for an eye bolt to allow me to use the pin anywhere on the rack. 

Mill: Drilled a cross-hole through the part to accommodate a quick-release pin, preventing it from slipping out of the rack.

## Process & Final Assembly

<video class="media-video" controls muted loop playsinline preload="metadata" alt="Video showing the final assembly of the custom machined aluminum weight rack pin installed and in use on a power rack" aria-label="Video showing the final assembly of the custom machined aluminum weight rack pin installed and in use on a power rack">
  <source src="/assets/pictures/rack-pin/rack-pin-demo.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

<div class="media-grid" markdown="1">

![Machining 6061 aluminum round stock on a lathe for the weight rack pin](../assets/pictures/rack-pin/rack-pin-lathe.jpg)

![The finished custom aluminum weight rack pin installed in the power rack](../assets/pictures/rack-pin/rack-pin-installed.jpg)

</div>

<script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.2.0/model-viewer.min.js"></script>
