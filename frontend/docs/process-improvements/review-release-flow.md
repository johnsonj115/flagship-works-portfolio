---
tags:
  - Manufacturing
  - Process Engineering
  - Optimization
---
# Design/Review Cycle Optimization

!!! tip "Summary"
    Implemented a structured four-gate design review process (preliminary, conceptual, drawing redlines, and final) to eliminate a single point of failure in engineering releases. By proving the process on my own work first, I successfully drove team adoption, drastically reducing missed components and late-stage rework, and ultimately dropping release errors to near zero.

## The Problem
Historically, with no defined review process, crucial parts were consistently missing on released BOMs. Engineers could self-sign and release their own work, creating a single point of failure for design mistakes. There was no defined process for peer review either, meaning there were no check-in points throughout a design to catch mistakes early.

## Ideation & Trade-offs
The most effective solution to this problem is to implement a design review process with regular gates (check-ins/reviews) designed to catch errors early. In my experience, this workflow breaks down into four distinct review phases to ensure nothing slips through the cracks:

1. **Preliminary Design Review:** After initial conceptual CAD work, this first gate ensures the core requirements of a project can be met and all critical parts are accounted for. It's incredibly frustrating to wrap up a design only to discover a missing component that requires significant rework to integrate. Once passed, an FG (Finished Good) number is generated, and detailed CAD work begins.
2. **Conceptual Design Review:** Once the detailed CAD is fleshed out, this gate verifies that all models and diagrams are correct. Designs often go through a few iterations of this review to catch any physical interferences or modeling mistakes. Upon approval, the focus shifts to creating drawings, schematics, and the top-level BOM.
3. **Drawing Redlines:** Before final sign-off, there is a dedicated loop for submitting drawings for redlines to ensure all manufacturing documentation, notes, and tolerances are perfectly accurate. 
4. **Final Review:** The last check before releasing for manufacture. By this point, all models, drawings, and BOMs have been heavily peer-reviewed and corrected; this serves as a final, high-level sanity check to ensure the entire engineering package is ready for ordering and production.

Adding multiple stages of review means that other team members have to take time out of their day to look at someone else's work. The hidden costs to time here certainly add up when you factor in the context-switching time. However, the time spent fixing mistakes that come from no review at all is far greater. Plus, finding and fixing mistakes acts as a form of training for the individual doing the work. After the same mistake is corrected a few times, you tend to notice when it's happening and correct it before sending it for review.

## Implementation & Troubleshooting
Implementing this process proved to be much more difficult than anticipated. To me, the concept was simple: periodic peer reviews would drastically reduce errors. However, others viewed it as a time-sink that didn't immediately yield deliverable work—a valid concern for a team swamped with backlogged orders. Instead of forcing an immediate team-wide rollout, I tested the process on my own work to demonstrate its efficiency and effectively reduced my release errors to zero. 


## Final Results & Impact
By piloting the four-gate review cycle on my own projects, I was able to tangibly demonstrate its value to the rest of the team. The results were undeniable: errors on released BOMs and drawings dropped to near zero. Seeing these benefits firsthand, the rest of the engineering team gradually adopted the workflow.

The long-term impact extended far beyond just catching mistakes early. It fundamentally shifted the team's culture toward collaboration and continuous learning. Although the new process required an upfront time investment for peer reviews, it ultimately saved countless hours that would have otherwise been spent scrambling to fix missing components and design errors on the manufacturing floor.

A flowchart of the full process can be seen below. It includes the intermediary steps that have to be completed before a review.




![Flowchart of the Design Review Cycle process displaying the preliminary, conceptual, drawing redlines, and final review steps](../assets/diagrams/review-dark.svg#only-dark){ .flowchart-vertical }
![Flowchart of the Design Review Cycle process displaying the preliminary, conceptual, drawing redlines, and final review steps](../assets/diagrams/review-light.svg#only-light){ .flowchart-vertical }


*[BOM]: Bill of Materials
*[CAD]: Computer-Aided Design
*[FG]: Finished Good
