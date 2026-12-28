"use client";
import {useState} from "react";
import {HomeDisclosure} from "@/components/home-disclosure";
import {FloridaParkMatcher} from "@/components/florida-park-matcher";
import {ParkDayPlanner,type PlannerPark} from "@/components/park-day-planner";
import type {DisneyPlanSelection} from "@/components/disney-park-matcher";
export function FloridaPricingTools({parks,embedded=false,initialParkSlug}:{parks:PlannerPark[];embedded?:boolean;initialParkSlug?:string}){
 const [selection,setSelection]=useState<DisneyPlanSelection|null>(null);
 const selectedName=selection?.parkLabel||parks.find(p=>p.slug===selection?.slug)?.name||"your park";
 return <section className="home-editorial home-discovery-deck" aria-labelledby="pricing-tools-heading" style={{paddingBlock:embedded?"0":"24px",background:embedded?"transparent":undefined,border:embedded?"none":undefined}}>
  <div className="section-wrap" style={embedded?{width:"100%",maxWidth:"none",padding:"6px",margin:0}:undefined}>
   <div className="home-discovery-intro"><p className="eyebrow">Your next park day, made easy</p><h2 id="pricing-tools-heading">How can we help you plan your park day?</h2><p>Choose one of the two options below to get started.</p></div>
   <div className="home-expand-grid">
    <HomeDisclosure id="florida-park-match" theme="planner" eyebrow="Find your best match" title="I need help deciding which park" description="Compare Florida’s parks by your family’s ages and favorite things to do. Discover the best match for your crew." action="Find my perfect park" media={<img src="/images/portfolio/peppa-rainbow-entrance.jpg" alt="" loading="lazy"/>}>
      <FloridaParkMatcher pricingTarget="#pricing-choose-park" onPlanPark={setSelection}/>
    </HomeDisclosure>
    <HomeDisclosure id="pricing-choose-park" theme="pricing" eyebrow="Compare tickets & pricing" title="I already know where I’m going" description={selection?"Your park match is "+selectedName+". Compare tickets using your family’s quiz choices.":"Choose your park and family size to compare verified ticket prices, passes and packages."} action={selection?"Compare "+selectedName+" tickets":"Compare my ticket prices"} aliases={["park-day-planner"]} media={<img src="/images/portfolio/busch-gardens-colorful-tower.webp" alt="" loading="lazy"/>}>
      <ParkDayPlanner parks={parks} disneySelection={selection} initialParkSlug={initialParkSlug}/>
    </HomeDisclosure>
   </div>
  </div>
 </section>
}
