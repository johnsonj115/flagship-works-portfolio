---
tags:
  - Docker
  - Home Automation
  - IoT
  - YAML
---
# Home Automation

!!! tip "Summary"
    Over the past ten years, I've built a comprehensive smart home ecosystem using Google Home, ESPHome, and Home Assistant. By running everything locally, I've centralized my lighting, security, and entertainment automations while ensuring my personal data is secure.

## Implementation Details
Using a combination of Google Home devices, Home Assistant, ESPHome, and Zigbee, I automated several rooms in my home and created routines triggered by specific conditions. 

I've built this setup over the past ten years, adding new devices and automations gradually. I started with a Google Home in my dorm room that would tell me about my day when I woke up or answer questions. Philips Hue light bulbs were the next addition, and I put them everywhere I could, creating automations to turn them off and on at certain times during the day or on command. Once I built the server, I added Home Assistant and connected my security system and TV to it. I created an automation to arm the security system automatically at night if I forget to do it before bed, and another to dim the lights whenever I start a movie on the downstairs TV.

Some recent additions include smart plugs for monitoring energy usage, and a mmWave radar sensor to turn the lights on when I walk into my office. I've also started moving app-specific automations to Home Assistant rather than having to manage multiple apps. There's a privacy element to it as well: with Home Assistant, everything runs locally on my own network and hardware, keeping my personal data secure and entirely within my control.

## Core Automations

*   **Presence & Scheduled Lighting:** Uses a combination of schedules, voice commands, and an ESPHome mmWave radar sensor to intelligently control lighting—like instantly turning on the lights when I walk into my office.
*   **Entertainment Immersion:** Automatically dims the living room lights as soon as I start a movie on the downstairs TV.
*   **Fail-Safe Security:** A scheduled automation that double-checks and arms the security system at a certain time each night, just in case I forgot before heading to bed.
*   **Energy Monitoring:** Tracks server and gaming computer power consumption using smart plugs to provide visibility into energy usage.