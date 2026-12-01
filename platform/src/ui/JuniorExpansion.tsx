"use client";
import {useEffect,useRef} from "react";
import {mountExpansion} from "./junior-expansion-player.mjs";
import "./junior-playground.css";
import "./junior-expansion.css";
export default function JuniorExpansion({lockedLevel,initialArea}:{lockedLevel?:number;initialArea?:string}){const ref=useRef<HTMLDivElement>(null);useEffect(()=>{if(ref.current)return mountExpansion(ref.current,{lockedLevel,initialArea})},[lockedLevel,initialArea]);return <div ref={ref} aria-label="Junior discovery library"/>}
