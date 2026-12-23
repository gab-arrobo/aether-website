---
title: Build your private 5G network with Charmed Aether SD-Core
date: 2024-10-08
---

– Contributed by [Canonical](https://www.linkedin.com/company/canonical/) –

You might recall that we [recently announced](https://ubuntu.com/blog/charmed-aether-sd-core-beta-release-announcement) the beta release of [Charmed Aether SD-Core](https://canonical-charmed-aether-sd-core.readthedocs-hosted.com/en/latest/), bringing automation to the Linux Foundation’s open source 5G software-defined core (SD-Core) networking software. SD-Core is distributed by the [Aether project](/) and is for anyone who wants to build a private 5G network. Canonical’s Charmed distribution of this software is designed to simplify deployment and operation of mobile 5G networks. In this blog, we’ll run through the benefits of using charms for your Aether SD-Core deployment.

## Aether SD-Core: Open source 5G network core for private 5G

![Aether logo](/wp-content/uploads/sites/11/2024/06/AETHER-png-small.png)

[SD-Core](/sd-core/) is built to be deployed and run as a cloud-native 5G core on Kubernetes. With SD-Core, an enterprise can achieve a private 5G deployment, with premium connectivity available for their devices on-site, instead of relying on traditional local area network solutions. What’s more, as free open source software, SD-Core is cost-efficient, and is trusted by the industry.

## 5G mobile network core: benefits and challenges

The 3rd Generation Partnership Project (3GPP)’s service-based architecture for 5G core networks provides flexibility, agility and programmability to mobile core networks, transforming a traditionally monolithic software architecture into a fully modular one. This brings efficiency and cost benefits to an operator. Networks can now be deployed on demand, across a distributed cloud infrastructure, and managed with software that can easily scale based on customer demand and dynamic system conditions.

However, as with any cloud-native software, an operator that adopts 5G core technologies requires a suitable set of tools that can flexibly deploy and manage the complex software that 5G core entails. This is because a 5G core network has multiple software components, such as the user plane function (UPF), requiring their own set of configurations and actions to perform software lifecycle management operations. Whilst automation can help manage a cloud-native 5G core with ease, enterprises do not necessarily have the know-how to operate automation software and manage a dozen complex scripts.

## What is Charmed Aether SD-Core?

Charmed Aether SD-Core addresses the challenges faced by enterprises that want to deploy and operate their private 5G networks with ease. It provides simple interfaces and removes the need for the necessary know-how on how to operate a private 5G core network.

Thanks to Canonical’s [Juju](https://juju.is/) orchestration engine, it is straightforward to deploy and run a 5G core network. All the complexity is managed by software operators, meaning that an IT admin at an enterprise can deploy and manage it with a simple set of CLI commands and an intuitive graphical user interface. Supported by Canonical’s proven software automation and orchestration engine Juju, which operates a wide range of open source products today, Charmed Aether SD-Core brings simplicity for private 5G for anyone.

## Perfect for a diverse set of edge computing use cases powered by a 5G core network

![Illustration of a factory, robots and medical equipment connected through 5G to a central server](/wp-content/uploads/sites/11/2024/10/Canonical-Blog-Image.png)

You can deploy Charmed Aether SD-Core as all-in-one on a single Kubernetes cluster, or as a distributed core with its control and user planes running separately on multiple clouds. Such separation enables a central 5G control plane, whereas the user plane is hosted as multiple separate instances at the network’s edge locations. This capability is excellent for an enterprise with multiple sites, each of which benefiting from hosting their own data processing at the edge, for on-site edge computing applications.

## See Charmed Aether SD-Core in action at Ubuntu Summit 2024

Charmed Aether SD-Core is fully automated and easily consumable by anyone who has a CNCF compliant Kubernetes running, such as [Canonical Kubernetes](https://ubuntu.com/kubernetes). At this year’s [Ubuntu Summit](https://events.canonical.com/event/51/), we will demonstrate it on COTS hardware on-site, along with a software-defined radio with an open source radio stack. This will showcase how one can leverage open source in telecommunications to build an end to end 5G network on equipment they can run anywhere.

***“We are excited about this live demonstration of Charmed Aether SD-Core which combines Aether SD-Core, a scalable open source cloud native mobile core for Private 5G deployments with Canonical’s powerful orchestration engine,” said Larry Peterson, Aether TST Chair. “Charmed Aether SD-Core simplifies the operation of a Private 5G, enabling enterprises to efficiently host their own edge applications.”***

## Run your private 5G core network at a lower cost

You may be a software developer working on a new application that could benefit from 5G, or a telecom specialist or network engineer building a new system that needs mobile connectivity. You may be a member of technical staff at an enterprise, looking into deploying and testing available open source solutions for a cost-effective private mobile network.

Whatever your reason for exploring private 5G networks, Charmed Aether SD-Core is a free open source software that is available as beta. We have documentation pages providing you with [tutorials and how-to guides](https://canonical-charmed-aether-sd-core.readthedocs-hosted.com/en/latest/) that will help you on your way to cloud-native private 5G. You can test Charmed Aether SD-Core with open source radio and user equipment (UE) software [simulators](https://github.com/omec-project/gnbsim) already, but check your country’s regulations and see if you can get a shared spectrum license for research and development purposes. Most agencies already support this at a very low cost today.

If you are curious about 5G and would like to test Charmed Aether SD-Core on your own CNCF compliant Kubernetes, such as [Canonical Kubernetes](https://ubuntu.com/kubernetes), you can deploy and try it today and [give us your feedback](https://github.com/canonical/charmed-aether-sd-core/issues/new?title=docs%3A+TYPE+YOUR+QUESTION+HERE&body=*Please%20describe%20the%20question%20or%20issue%20you%27re%20facing%20with%20%22Charmed%20Aether%20SD-Core%20documentation%22.*%0A%0A%0A%0A%0A---%0A*Reported+from%3A+https://canonical-charmed-aether-sd-core.readthedocs-hosted.com/en/latest/*).
