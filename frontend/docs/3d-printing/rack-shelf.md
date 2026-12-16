---
tags:
  - 3D Printing
  - CAD
  - SolidWorks
---
# Rack Shelf Assembly

!!! tip "Summary"
    I designed and 3D-printed a custom, modular 19-inch rack shelf with sliding drawers to cleanly organize small, non-rack-mountable home server equipment, bypassing the need for expensive commercial solutions.

<model-viewer
  class="cad-viewer"
  src="/assets/models/rack_assembly_v31.glb"
  alt="Interactive 3D CAD model of the modular 3D-printed 19-inch server rack shelf assembly with sliding drawers"
  orientation="0deg -90deg 0deg"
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
    // Paint the uncolored model once it loads
    viewer.addEventListener('load', (event) => {
      const material = event.target.model?.materials?.[0];
      if (!material) return;
      // Set color using RGBA (anodized blue look)
      material.pbrMetallicRoughness.setBaseColorFactor([0.1, 0.4, 0.8, 1.0]);
      // Slightly metallic plastic finish
      material.pbrMetallicRoughness.setMetallicFactor(0.3);
      material.pbrMetallicRoughness.setRoughnessFactor(0.4);
    });
  })();
</script>

## The Problem
Several of the devices that make up my home server stack are small and not rack-mountable. Commercial solutions are limited and expensive for what they do. 

## Design Considerations and Ideation
To optimize for cost and reduce lead time, I designed and 3D-printed a custom solution. Although the design isn't overly complex, there were a few key requirements:

1. Fit any standard 19-inch rack and follow rack-unit spacing. 
2. Mount only to the front of the rack.
3. Be strong enough to support the weight of the shelf itself and all devices.
4. Designed as modular components to fit the build volume of my printer, while maintaining strict dimensional tolerances when fully assembled.
5. Utilize a drawer system to allow all devices to be swapped easily. 

The devices that needed to be mounted:

- Raspberry Pi 3B+
- Netgear 1Gb Network Switch
- Philips Hue Bridge

Initially, I tried to use a dovetail-style joint to connect the three sections of the shelf. Printing tolerances made it difficult to guarantee a secure fit and introduced a sag across the width of the fully assembled shelf. Instead, I opted for designing in features to accept loose hardware. These features needed to be recessed so the drawers could slide without interfering. In the middle section, I added hexagonal recesses to hold #10-32 nuts. On the left and right side sections, I added a counterbore for the screw head.

## Manufacturing Considerations
The printer I use is a Creality Ender 5 Plus with a bed size of 350x350x400mm. I typically use eSun PLA+ material for all of my functional prints since PLA is strong enough for most applications and doesn't require a sealed enclosure to trap heat like ABS does. The biggest consideration for this design was the print orientation and supports. After trialing several slicer settings in Cura, I determined that laying the parts down flat provided the best trade-off between difficult-to-remove supports and form tolerances for specific features like the hexagonal nut cutouts and drawer slide pockets. 

## Assembly Video

<video class="media-video" controls muted loop playsinline preload="metadata" alt="CAD animation demonstrating the modular assembly and sliding drawers of the 3D-printed 19-inch server rack shelf" aria-label="CAD animation demonstrating the modular assembly and sliding drawers of the 3D-printed 19-inch server rack shelf">
  <source src="/assets/videos/Rack%20Assembly%20v33.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

<script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.2.0/model-viewer.min.js"></script>


*[CAD]: Computer-Aided Design
*[PLA]: Polylactic Acid
