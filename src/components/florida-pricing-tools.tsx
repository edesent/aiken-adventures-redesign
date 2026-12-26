"use client";
import {useState} from "react";
import {HomeDisclosure} from "@/components/home-disclosure";
import {FloridaParkMatcher} from "@/components/florida-park-matcher";
import {ParkDayPlanner,type PlannerPark} from "@/components/park-day-planner";
import type {DisneyPlanSelection} from "@/components/disney-park-matcher";
export function FloridaPricingTools({parks}:{parks:PlannerPark[]}){
 const [selection,setSelection]=useState<DisneyPlanSelection|null>(null);
 const selectedName=selection?.parkLabel||parks.find(p=>p.slug===selection?.slug)?.name||"your park";
 return <section className="home-editorial home-discovery-deck" aria-labelledby="pricing-tools-heading" style={{paddingBlock:"24px"}}>
  <div className="section-wrap">
   <div className="home-discovery-intro"><p className="eyebrow">Your next park day, made easy</p><h2 id="pricing-tools-heading">Where should your adventure begin?</h2><p>Choose what you need today. Both tools help you find the right tickets before you buy.</p></div>
   <div className="home-expand-grid">
    <HomeDisclosure id="florida-park-match" theme="planner" eyebrow="Not sure where to go?" title="Which park is right for me?" description="Compare Florida’s parks by your family’s ages and favorite things to do. Discover the best match for your crew." action="Find my perfect park" media={<img src="/images/portfolio/peppa-rainbow-entrance.jpg" alt="" loading="lazy"/>}>
      <FloridaParkMatcher pricingTarget="#pricing-choose-park" onPlanPark={setSelection}/>
    </HomeDisclosure>
    <HomeDisclosure id="pricing-choose-park" theme="pricing" eyebrow="Already know where you’re going?" title="How much will my park day cost?" description={selection?"Your park match is "+selectedName+". Compare tickets using your family’s quiz choices.":"Choose your park and family size to compare verified ticket prices, passes and packages."} action={selection?"Compare "+selectedName+" tickets":"Compare my ticket options"} aliases={["park-day-planner"]} media={<img src="/images/portfolio/busch-gardens-colorful-tower.webp" alt="" loading="lazy"/>}>
      <ParkDayPlanner parks={parks} disneySelection={selection}/>
    </HomeDisclosure>
   </div>
  </div>
 </section>
}
