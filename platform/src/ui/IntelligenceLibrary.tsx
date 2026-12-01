"use client";
import {useEffect,useRef} from "react";
import {mountPlayground} from "./junior-playground.mjs";
import "./junior-playground.css";
export default function IntelligenceLibrary({lockedLevel}:{lockedLevel?:number}){const ref=useRef<HTMLDivElement>(null);useEffect(()=>{if(ref.current)return mountPlayground(ref.current,{lockedLevel})},[lockedLevel]);return <div ref={ref} aria-label="Junior intelligence library"/>}
