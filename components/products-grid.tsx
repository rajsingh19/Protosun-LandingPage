import { HeartPulse, Pill, Sprout, Tablets } from "lucide-react"
import {
  BlisterPack,
  BottleSpoon,
  BottleCup,
  Liver,
  ShieldLeaf,
  Kidney,
  Lungs,
  Stomach,
} from "@/components/custom-icons"
import { ProductCard, type Product } from "@/components/product-card"

const PRODUCTS: Product[] = [
  {
    title: "Jollydol-P Tablets",
    description:
      "Aceclofenac + Paracetamol tablets for effective pain relief, inflammation reduction, and fever management.",
    icon: BlisterPack,
    variant: "blue",
  },
  {
    title: "Jollydol-MP Suspension",
    description:
      "Mefenamic Acid + Paracetamol suspension specially formulated for pain and fever relief in children.",
    icon: BottleSpoon,
    variant: "blue",
  },
  {
    title: "Jollypod-50 Dry Syrup",
    description:
      "Cefpodoxime Oral Suspension IP (10g/30ml). An effective antibiotic dry syrup designed for paediatric use.",
    icon: BottleCup,
    variant: "blue",
  },
  {
    title: "Jollypod-50 CV Dry Syrup",
    description:
      "Cefpodoxime + Clavulanic Acid antibiotic dry syrup for managing susceptible bacterial infections as prescribed.",
    icon: BottleCup,
    variant: "blue",
  },
  {
    title: "Jolifix-200 Tablets",
    description:
      "Cefixime 200 mg cephalosporin antibiotic tablets for treating susceptible bacterial infections under supervision.",
    icon: BlisterPack,
    variant: "blue",
  },
  {
    title: "Jolifix-OF-200 Tablets",
    description:
      "Ofloxacin 200 mg fluoroquinolone antibiotic tablets for susceptible bacterial infections, used only as prescribed.",
    icon: Tablets,
    variant: "blue",
  },
  {
    title: "Jolifix-50 Dry Syrup",
    description:
      "Cefixime 50 mg oral antibiotic dry syrup formulation for treating susceptible bacterial infections as prescribed.",
    icon: BottleCup,
    variant: "blue",
  },
  {
    title: "Jolifix-M Syrup",
    description:
      "Ofloxacin + Metronidazole antimicrobial combination syrup prescribed for targeted bacterial and mixed infections.",
    icon: BottleSpoon,
    variant: "blue",
  },
  {
    title: "Protohazma-LS Capsules",
    description:
      "Rabeprazole + Levosulpiride capsules for managing acid-related gastrointestinal disorders and associated symptoms.",
    icon: Pill,
    variant: "blue",
  },
  {
    title: "Proto-Gold Capsules",
    description:
      "Ginseng, Lycopene, multivitamin & multimineral capsules formulated to support daily nutritional wellness.",
    icon: HeartPulse,
    variant: "blue",
  },
  {
    title: "Sunproliv Syrup",
    description:
      "Ayurvedic proprietary medicine formulated for liver disorders, indigestion, jaundice, and flatulence.",
    icon: Liver,
    variant: "green",
  },
  {
    title: "Sunproliv-ST Syrup",
    description:
      "Sugar-free Ayurvedic proprietary medicine positioned for comprehensive liver-related support.",
    icon: ShieldLeaf,
    variant: "green",
  },
  {
    title: "Protopilesgo Capsules",
    description:
      "Ayurvedic proprietary capsules to help relieve pain, burning, and bleeding associated with piles.",
    icon: Kidney,
    variant: "green",
  },
  {
    title: "Protocough Syrup",
    description:
      "Ayurvedic cough syrup for chest congestion and cough relief, featuring a non-drowsy formula.",
    icon: Lungs,
    variant: "green",
  },
  {
    title: "Protohazma Syrup",
    description:
      "Ayurvedic digestive and appetite-support syrup crafted for indigestion and overall digestive wellness.",
    icon: Stomach,
    variant: "green",
  },
  {
    title: "Protohazma-Plus Powder",
    description:
      "Herbal digestive wellness powder formulated to support healthy bowel regularity and digestive comfort.",
    icon: Sprout,
    variant: "green",
  },
]

export function ProductsGrid() {
  return (
    <div className="relative z-10 pb-12 pt-10">
      <div className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-4 gap-x-3 gap-y-3.5 md:gap-6">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.title} {...product} />
        ))}
      </div>
    </div>
  )
}
