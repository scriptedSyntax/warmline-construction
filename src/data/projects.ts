import stairs from "@/assets/concrete-stairs.jpg";
import sewer from "@/assets/sewer-works.jpg";
import cabro from "@/assets/cabro-paving.jpg";
import villa from "@/assets/villa.jpg";
import cantilever from "@/assets/hero-cantilever.jpg";
import steel from "@/assets/steel-frame.jpg";

export type Sector = "Residential" | "Commercial" | "Roads & Paving" | "Water & Sanitation";
export const SECTORS: Sector[] = ["Residential", "Commercial", "Roads & Paving", "Water & Sanitation"];

export interface Project {
  slug: string;
  title: string;
  sector: Sector;
  category: string;
  location: string;
  year: string;
  size: string;
  client: string;
  image: string;
  summary: string;
  scope: string[];
  specs: { label: string; value: string }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "mioro-dining-hall",
    title: "Mioro Secondary Dining Hall",
    sector: "Commercial",
    category: "Institutional",
    location: "Murang'a County",
    year: "2024",
    size: "840 m²",
    client: "Public — Ministry of Education",
    image: stairs,
    summary: "A 600-seat dining hall and kitchen block delivered to tender drawings for a public secondary school.",
    scope: ["Reinforced concrete frame and roof structure", "Commercial kitchen fit-out and drainage", "Terrazzo floors, ventilation and lighting", "External works and storm-water channels"],
    specs: [{ label: "Structure", value: "RC frame, steel truss roof" }, { label: "Duration", value: "7 months" }, { label: "Capacity", value: "600 students" }],
  },
  {
    slug: "sewer-works",
    title: "Trunk Sewer Extension",
    sector: "Water & Sanitation",
    category: "Sewer Works",
    location: "Nairobi Eastlands",
    year: "2023",
    size: "2.4 km",
    client: "Public — Water Services Board",
    image: sewer,
    summary: "Excavation, laying and commissioning of a 450 mm concrete trunk sewer with precast manholes.",
    scope: ["Trench excavation and shoring", "450 mm spigot-and-socket concrete pipes", "28 precast manholes with benching", "Reinstatement and pressure testing"],
    specs: [{ label: "Pipe", value: "DN450 concrete" }, { label: "Manholes", value: "28 precast" }, { label: "Duration", value: "5 months" }],
  },
  {
    slug: "cabro-works",
    title: "Estate Access Road Cabro Works",
    sector: "Roads & Paving",
    category: "Cabro Works",
    location: "Kiambu County",
    year: "2024",
    size: "6,200 m²",
    client: "Private — Residential estate",
    image: cabro,
    summary: "Interlocking cabro paving of estate access roads with kerbs, channels and walkways.",
    scope: ["Sub-grade preparation and compaction", "Hardcore and murram sub-base", "80 mm interlocking cabro paving", "Kerbing, channels and culverts"],
    specs: [{ label: "Paving", value: "80 mm cabro" }, { label: "Kerbs", value: "1.9 km" }, { label: "Duration", value: "10 weeks" }],
  },
  {
    slug: "karen-villa",
    title: "Karen EPS Family Villa",
    sector: "Residential",
    category: "Private Residence",
    location: "Karen, Nairobi",
    year: "2025",
    size: "260 m²",
    client: "Private",
    image: villa,
    summary: "A two-storey, four-bed villa raised in EPS sandwich panels with stone cladding and a flat concrete roof.",
    scope: ["EPS wall panels and shotcrete skins", "Beam-and-block first floor slab", "Stone cladding, aluminium glazing", "Landscaping and cabro driveway"],
    specs: [{ label: "System", value: "EPS panels" }, { label: "Duration", value: "6 months" }, { label: "Bedrooms", value: "4" }],
  },
  {
    slug: "riverline-offices",
    title: "Riverline Office Pavilion",
    sector: "Commercial",
    category: "Commercial",
    location: "Bypass, Nairobi",
    year: "2023",
    size: "1,150 m²",
    client: "Private — Developer",
    image: cantilever,
    summary: "A three-storey office pavilion with a cantilevered concrete canopy and open-plan floors.",
    scope: ["Piled foundations and RC frame", "Post-tensioned cantilever canopy", "Curtain-wall glazing", "MEP and fire services coordination"],
    specs: [{ label: "Storeys", value: "3" }, { label: "Canopy", value: "6 m cantilever" }, { label: "Duration", value: "11 months" }],
  },
  {
    slug: "elevated-water-tank",
    title: "Elevated Water Storage Tower",
    sector: "Water & Sanitation",
    category: "Water Supply",
    location: "Machakos County",
    year: "2022",
    size: "500 m³",
    client: "Public — County Government",
    image: steel,
    summary: "A braced steel tower carrying a 500 m³ storage tank feeding a gravity distribution network.",
    scope: ["Reinforced concrete pad foundations", "Braced steel lattice tower", "Pressed-steel sectional tank", "Rising main and distribution pipework"],
    specs: [{ label: "Capacity", value: "500 m³" }, { label: "Height", value: "18 m" }, { label: "Duration", value: "4 months" }],
  },
];
