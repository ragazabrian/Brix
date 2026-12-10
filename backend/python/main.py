"""
Brix Platform - Python FastAPI Engineering, Telemetry & AI Microservice
Run: uvicorn main:app --host 0.0.0.0 --port 8001 --reload
Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
"""
from __future__ import annotations

import math
from typing import List, Optional
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="Brix Python Engineering & Telemetry API",
    version="2.0.0",
    description="Hyperscale data center engineering calculations, campus telemetry, and AI routing.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


class ElectricalRequest(BaseModel):
    voltage_kv: float = Field(13.8, gt=0)
    current_amps: float = Field(180.0, gt=0)
    power_factor: float = Field(0.85, gt=0, le=1.0)
    target_pf: float = Field(0.96, gt=0, le=1.0)
    cable_length_m: float = Field(180.0, ge=0)


class CoolingRequest(BaseModel):
    it_load_kw: float = Field(1500.0, gt=0)
    delta_t_c: float = Field(10.0, gt=0)
    pipe_diameter_mm: float = Field(150.0, gt=0)
    pump_efficiency: float = Field(0.78, gt=0, le=1.0)


class AiPromptRequest(BaseModel):
    prompt: str
    campus_id: Optional[str] = "all"


CAMPUSES = [
    {"id": "dfw-11", "code": "DFW 11.034", "region": "Irving, TX", "mw": 240, "readiness": 92},
    {"id": "iad-08", "code": "IAD 08.112", "region": "Ashburn, VA", "mw": 310, "readiness": 88},
    {"id": "cmh-05", "code": "CMH 05.019", "region": "New Albany, OH", "mw": 195, "readiness": 84},
    {"id": "phx-03", "code": "PHX 03.008", "region": "Mesa, AZ", "mw": 180, "readiness": 91},
    {"id": "pdx-02", "code": "PDX 02.041", "region": "Hillsboro, OR", "mw": 165, "readiness": 89},
    {"id": "slc-04", "code": "SLC 04.012", "region": "West Jordan, UT", "mw": 180, "readiness": 94},
]


@app.get("/api/v1/health")
def health() -> dict:
    return {"status": "ok", "service": "brix-python-api", "runtime": "Python/FastAPI"}


@app.get("/api/v1/campuses")
def list_campuses() -> List[dict]:
    return CAMPUSES


@app.post("/api/v1/engineering/electrical")
def compute_electrical(req: ElectricalRequest) -> dict:
    apparent_kva = math.sqrt(3) * req.voltage_kv * req.current_amps
    real_kw = apparent_kva * req.power_factor
    phi_1 = math.acos(min(1.0, max(0.01, req.power_factor)))
    phi_2 = math.acos(min(1.0, max(0.01, req.target_pf)))
    cap_bank_kvar = max(0.0, real_kw * (math.tan(phi_1) - math.tan(phi_2)))
    v_drop_volts = math.sqrt(3) * req.current_amps * (req.cable_length_m / 1000.0) * 0.14
    v_drop_pct = (v_drop_volts / (req.voltage_kv * 1000.0)) * 100.0
    return {
        "apparent_kva": round(apparent_kva, 2),
        "real_kw": round(real_kw, 2),
        "cap_bank_kvar": round(cap_bank_kvar, 2),
        "v_drop_pct": round(v_drop_pct, 3),
        "nec_pass": v_drop_pct <= 3.0,
    }


@app.post("/api/v1/engineering/cooling")
def compute_cooling(req: CoolingRequest) -> dict:
    mass_flow_kg_s = req.it_load_kw / (4.186 * req.delta_t_c)
    flow_gpm = mass_flow_kg_s * 15.8503
    area_m2 = math.pi * ((req.pipe_diameter_mm / 1000.0) / 2.0) ** 2
    velocity_m_s = (mass_flow_kg_s / 1000.0) / area_m2
    return {
        "mass_flow_kg_s": round(mass_flow_kg_s, 2),
        "flow_gpm": round(flow_gpm, 1),
        "velocity_m_s": round(velocity_m_s, 2),
        "ashrae_pass": velocity_m_s <= 3.0,
    }


@app.post("/api/v1/ai/query")
def ai_query(req: AiPromptRequest) -> dict:
    return {
        "engine": "brix-python-rag",
        "campus_id": req.campus_id,
        "summary": f"Processed telemetry query for {req.campus_id}: {req.prompt[:120]}",
    }
