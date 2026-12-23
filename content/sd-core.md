---
title: SD-Core
layout: component
short: A cloud native 4G/5G disaggregated mobile core, and the centerpiece of Aether.
lede: SD-Core (or Aether Core) is a cloud native 4G/5G disaggregated mobile core and the centerpiece of Aether.
logo: /wp-content/uploads/sites/11/2024/06/SD-CORE_LOGO.png
diagram:
  src: /wp-content/uploads/sites/11/2024/05/SD-Core-Arch_1705076412.webp
  alt: SD-Core architecture. The 5G control plane functions and the 4G control plane functions share one UPF, which connects base stations to the Internet.
resources:
  - {name: White paper, kind: PDF, url: /wp-content/uploads/sites/11/2024/05/SD-Core-Technical-White-Paper-FINAL-1.pdf}
  - {name: Guide, kind: Docs, url: 'https://docs.sd-core.aetherproject.org/'}
videos:
  - {id: OGAPuLmZBdc, title: Watch the SD-Core video}
---

The SD-Core control plane simultaneously supports 5G standalone, 5G non-standalone, and 4G/LTE deployments.

The rich runtime API of SD-Core enables operators to provision subscribers; set QoS parameters for slices; control runtime configuration of network functions; and provide telemetry data to third-party applications. Third-party applications can then leverage the API to support closed loop control for edge applications.
