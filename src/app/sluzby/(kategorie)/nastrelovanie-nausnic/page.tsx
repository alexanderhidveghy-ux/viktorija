import type { Metadata } from "next";
import NausniceContent from "./NausniceContent";

export const metadata: Metadata = {
    title: "Nastreľovanie náušníc Bratislava | Viktorija Kendra",
    description: "Nastreľovanie náušníc a prepichnutie uší v Bratislave pre bábätká, deti aj dospelých. Systém STUDEX, chirurgická oceľ 316LVM. Obe uši s náušnicami 68 €.",
    alternates: { canonical: "/sluzby/nastrelovanie-nausnic" },
};

export default function PiercingPage() {
    return <NausniceContent />;
}
