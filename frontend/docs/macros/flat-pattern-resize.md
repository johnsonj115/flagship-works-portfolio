---
tags:
  - SolidWorks
  - VBA
  - Automation
---
# Flat Pattern Resize

!!! tip "Summary"
    To eliminate a tedious, 12-step manual process for scaling sheet metal flat pattern drawings, I developed a SolidWorks macro that automates sheet and annotation resizing based on a single user input. This solution reduced drawing setup time from about 1 minute to just a few seconds per part, saving nearly an hour on a typical 50-part design phase while greatly reducing operator click-fatigue and errors.

## The Problem
Every sheet metal part needs a flat pattern drawing detailing bend locations and overall shape to be laser cut or stamped from stock. The drawing view must be 1:1 scale for the machinery to cut the material to the correct size. Most parts are significantly larger than C-Size drawings, so the sheet size and all text must be scaled up to match the size of a flat part. The process for scaling a print to match is as follows:

1. Create new drawing and insert model.
2. Dimension the overall length of the part to determine how wide the sheet needs to be.
3. Change the sheet width to the overall length plus a few inches so there is space for dimensioning. 
4. Change the sheet height to sheet width * 0.65 (the size ratio of a C-Size template).
5. Navigate to "Document Properties".
6. Click on "Annotations".
7. Click on "Font".
8. Adjust font size to sheet width * 0.08 (arbitrary number that always produces legible text).
9. Click on "Dimensions".
10. Repeat font size adjustment.
11. Check and uncheck "Scale with dimension height" option under the "Arrows" section to force the existing dimension to update.
12. Begin detailing print.

This process usually takes around 1 minute per drawing and only sets up the drawing for further detailing. If a mistake occurs, steps 3-11 must be repeated, effectively doubling the setup time. Not only is this process time-consuming, but it introduces "click-fatigue" to the user. There are 7 pop-up menus to navigate through, 4 different text boxes to input values into, and 2 different formulas for a user to remember, creating several points of failure for mistakes to creep in and force the user to repeat the process.

## Ideation & Trade-offs
Initially, I considered writing a macro to simulate UI clicks and menu navigation, but this approach proved unreliable. Fortunately, utilizing specific SolidWorks API functions for fonts and dimensions made the macro significantly more robust and less prone to crashing if a simulated click didn't execute correctly.

## Implementation & Troubleshooting
For this macro to work effectively it had to meet these requirements:

1. Ask the user for a new sheet width and use it to calculate font sizes.
2. Correctly resize both the sheet width and height based on the given value.
3. Apply the new sizes to existing and new annotations.
4. Keep the sheet and view scales at a 1:1 ratio.

Creating a pop-up that asks the user for a new sheet width and scaling the sheet size was the easy part. Scaling the font sizes was more challenging, but I resolved it by identifying and applying the correct API functions. The most challenging part was getting it to update existing annotations like the overall width dimension and notes at the bottom of the print. The macro would change the settings for *new* annotations, but existing ones would fail to update. A combination of very specific API calls instead of the more general formatting ones and some simulated clicks (force rebuild) solved the problem.

The new process for scaling the sheet to match the size of the part is now:

1. Create new drawing and insert model.
2. Dimension the overall length of the part to determine how wide the sheet needs to be.
3. Run macro.
4. Enter new sheet width value based on overall length of the part plus a few inches.
5. Begin detailing print.

The macro runs in seconds and can easily be re-run if needed. Given that a typical new design requires a minimum of 50 new parts to detail, sometimes double or triple that amount, the time savings compound rapidly.

## Final Results & Impact

- **Time Savings:** Decreased flat pattern drawing setup time from ~1 minute per part to a few seconds, saving roughly 50+ minutes per average design phase (50+ parts).
- **Reduced Error Rates:** Eliminated manual calculations and multi-menu navigation, preventing errors related to incorrect scaling or forgotten steps.
- **Improved Workflow & Qualitative Impact:** Replaced a tedious 12-step process with a streamlined 5-step process, significantly reducing "click-fatigue" and frustration for users.
- **Robust Automation:** Built a reliable solution using precise SolidWorks API calls for fonts and dimensions, avoiding brittle UI simulation and ensuring seamless updates to both new and existing annotations.

*[API]: Application Programming Interface
*[UI]: User Interface
*[VBA]: Visual Basic for Applications
