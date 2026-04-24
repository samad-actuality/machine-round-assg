"use client";

import { ScopeTemplate } from "@/components/scope";
import { Maximize, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
const initDummyContent=`
    <h1>Project Scope: Global Logistics Infrastructure Expansion</h1>
    
    <h2>1. Executive Summary</h2>
    <p>This document outlines the detailed scope of work for the Global Logistics Infrastructure Expansion (GLIE) project. The project aims to modernize and expand secondary distribution hubs in key geographic regions, ensuring seamless integration with autonomous transit corridors currently in development. By optimizing the middle-mile logistics network, GLIE will reduce operational overhead by approximately 18% while simultaneously increasing capacity for specialized cargo handling by 25%.</p>
    <p>The successful execution of this initiative is critical for maintaining market leadership in an increasingly competitive global supply chain landscape. This project emphasizes scalability, environmental sustainability, and the adoption of cutting-edge warehouse automation technologies.</p>
    
    <h2>2. Project Background and Justification</h2>
    <p>Over the past five years, the volume of international shipping has seen unprecedented growth, driven by the expansion of cross-border e-commerce and a shift towards decentralized manufacturing models. Existing infrastructure, while robust for previous demand levels, is reaching its peak throughput capacity during seasonal surges. Furthermore, the transition towards electrified heavy-duty transit requires specialized charging and maintenance infrastructure that is not currently present in the legacy distribution hubs.</p>
    <p>A comprehensive audit of current assets identified three primary bottlenecks: inefficient loading bay orientation, outdated sorting logic within the primary conveyor systems, and limited square footage for temperature-sensitive storage. The GLIE project was authorized to address these deficiencies through a phased approach of physical expansion and digital transformation.</p>

    <h2>3. Scope of Work</h2>
    <h3>3.1 Site Survey and Zoning Analysis</h3>
    <p>Before any physical construction begins, a rigorous site survey will be conducted across all twelve targeted locations. This includes geotechnical investigations to ensure soil stability for high-density vertical racking systems, and a comprehensive zoning analysis in coordination with local municipal authorities. All necessary building permits and environmental impact waivers must be secured prior to the commencement of Phase 2.</p>
    <p>Topographic mapping using LIDAR-equipped drones will provide the baseline data for the refined architectural models. This data will be integrated into the Central Project Dashboard, allowing for real-time visualization of site readiness across different global time zones.</p>

    <h3>3.2 Structural Expansion and Retrofitting</h3>
    <p>Physical expansion involves the construction of an additional 50,000 square feet of multi-level storage area for each hub. These structures will utilize high-tensile steel frames and fire-rated exterior cladding. Retrofitting of legacy halls will occur concurrently, focusing on the reinforcement of structural columns to support autonomous sorting robots on mezzanine levels.</p>
    <p>Energy-efficient HVAC systems will be installed throughout, utilizing heat-recovery ventilation and high-efficiency particulate air (HEPA) filtration to maintain a controlled environment for high-value electronics and pharmaceutical shipments.</p>

    <h3>3.3 Digital Infrastructure and Automation</h3>
    <p>A redundant 10Gbps fiber optic backbone will be installed at each site to support the high-density wireless network required for autonomous mobile robots (AMRs). The sorting logic will be migrated to an AI-driven Warehouse Management System (WMS) capable of predictive slotting and dynamic inventory balancing.</p>
    <p>Human-machine interface (HMI) stations will be positioned at critical junctions, providing staff with real-time analytics and predictive maintenance alerts for the conveyor systems. Integration with regional customs databases will be automated to streamline international transshipments.</p>

    <h2>4. Deliverables and Milestones</h2>
    <ul>
      <li><strong>Milestone 1: Preliminary Design Approval (M3)</strong> - Completion of all architectural drawings and WMS integration specs.</li>
      <li><strong>Milestone 2: Substructure Completion (M9)</strong> - Foundations and underground utility grids finalized at all primary sites.</li>
      <li><strong>Milestone 3: Automation Grid Activation (M15)</strong> - Successful deployment and stress-testing of AMR networks within the first six hubs.</li>
      <li><strong>Milestone 4: Full Operational Readiness (M24)</strong> - Project hand-over and completion of staff training programs.</li>
    </ul>

    <h2>5. Technical Constraints</h2>
    <p>Construction activities must not interrupt existing daily operations. All work must be partitioned to allow for continuous truck movement and inventory flow. Furthermore, all digital migrations must have a verified roll-back plan to ensure no more than 15 minutes of downtime during production hours.</p>

    <h2>6. Risk Mitigation</h2>
    <p>Supply chain volatility for semiconductor and specialized steel components is identified as the primary risk. To mitigate this, bulk advance orders will be placed 12 months in advance of Phase 3. Additionally, a pool of certified local subcontractors has been identified in each region to minimize mobilization delays caused by international travel restrictions.</p>

    <h2>7. Environmental Stewardship</h2>
    <p>As part of our commitment to the Green Logistics Initiative, all expanded facilities will feature rooftop solar arrays and integrated rainwater harvesting systems for landscape irrigation and facility maintenance. We aim for a net-zero operational carbon footprint for all new square footage within the first three years of activation.</p>

    <hr />

    <h1>Detailed Technical Appendix</h1>
    <h2>A1. Racking and Storage Systems</h2>
    <p>The project will utilize VNA (Very Narrow Aisle) racking configurations to maximize storage density. Specialized seismic dampers will be integrated into the rack feet in regions prone to tectonic activity. Each pallet position will be equipped with low-cost passive RFID tags for 100% accurate inventory tracking.</p>

    <h2>A2. Autonomous Transit Integration</h2>
    <p>The loading docks will be redesigned to support automated docking procedures for autonomous heavy trucks. Inductive charging pads will be embedded in the dock leveling surfaces, allowing vehicles to recharge while loading or unloading cargo.</p>

    <h2>A3. Personnel Workspace Modernization</h2>
    <p>While automation is a focus, the project also includes the modernization of personnel breakrooms and administration offices. These spaces will feature ergonomic workstations, natural daylighting via smart-tinting glass, and integrated wellness zones to support the on-site operational teams.</p>

    <p><em>Document Version: 4.2.0 | Last Updated: April 2026</em></p>
    
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    
    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>

    <p>Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?</p>

    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.</p>

    <p>End of Document.</p>
  `
export default function Home() {
  const [scale, setScale] = useState(0.75);
  const [content, setContent] = useState(initDummyContent);

  const handleZoomInOut = (isZoomIn = true, reset = false) => {
    const newScale = isZoomIn ? scale + 0.1 : scale - 0.1;
    const clampedScale = Math.max(0.2, Math.min(3, newScale));
    setScale(clampedScale);
  };

  return (
    <>
      <div className='sticky shadow-lg top-0 z-50 bg-white/80 backdrop-blur-sm p-2 w-fit mx-auto rounded mt-4'>
        <div className='flex gap-3 z-50'>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleZoomInOut(false)}
          >
            <ZoomOut className='w-5 h-5' />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleZoomInOut(true, true)}
          >
            <Maximize className='w-5 h-5' />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleZoomInOut(true)}
          >
            <ZoomIn className='w-5 h-5' />
          </Button>
        </div>
      </div>
      <div
        style={{
          transform: `scale(${scale})`,
          transition: "transform 0.3s ease-in-out",
          transformOrigin: "top center",
        }}
      >
        <ScopeTemplate showEditor={true} content={content} setContent={setContent} key={content} />
      </div>
    </>
  );
}
