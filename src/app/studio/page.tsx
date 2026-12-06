"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, ImagePlus, Minus, Plus, RotateCcw, ShoppingBag, Shirt, Sparkles, Upload, X } from "lucide-react";

type Design = { id: string; name: string; creator: string; kind: "type" | "symbol"; label: string };

const designs: Design[] = [
  { id: "signal", name: "Stay Original", creator: "Nora Studio", kind: "type", label: "STAY\\nORIGINAL" },
  { id: "form", name: "Form / Function", creator: "Milo Works", kind: "type", label: "FORM /\\nFUNCTION" },
  { id: "create", name: "Create Daily", creator: "Studio North", kind: "type", label: "CREATE\\nDAILY." },
  { id: "orbit", name: "Orbit Mark", creator: "Nora Studio", kind: "symbol", label: "✳" },
];

const colors = [
  { id: "black", name: "Black", value: "#17191b", border: "#45494d" },
  { id: "white", name: "White", value: "#f0eee8", border: "#d8d5cd" },
  { id: "gray", name: "Grey", value: "#85898d", border: "#85898d" },
];

export default function StudioPage() {
  const [model, setModel] = useState("Classic tee");
  const [color, setColor] = useState("black");
  const [size, setSize] = useState("M");
  const [designId, setDesignId] = useState("signal");
  const [uploadUrl, setUploadUrl] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [x, setX] = useState(50);
  const [y, setY] = useState(43);
  const [scale, setScale] = useState(100);
  const [payment, setPayment] = useState("cod");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [showOrder, setShowOrder] = useState(false);
  const [notice, setNotice] = useState("");

  const selectedDesign = useMemo(() => designs.find((item) => item.id === designId) ?? designs[0], [designId]);
  const selectedColor = colors.find((item) => item.id === color) ?? colors[0];

  useEffect(() => () => {
    if (uploadUrl.startsWith("blob:")) URL.revokeObjectURL(uploadUrl);
  }, [uploadUrl]);

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setNotice("Please choose an image file.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setNotice("Image must be smaller than 8 MB.");
      return;
    }
    setUploadUrl(URL.createObjectURL(file));
    setUploadName(file.name);
    setNotice("");
  }

  function resetPosition() {
    setX(50);
    setY(43);
    setScale(100);
  }

  function submitOrder() {
    if (!name.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      setNotice("Please complete your contact and delivery details.");
      return;
    }
    setNotice("");
    setShowOrder(true);
  }

  return (
    <main className="min-h-screen bg-[#090b0e] text-[#f4f5f2]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090b0e]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 lg:px-10">
          <a href="/" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#c6f36b] text-lg font-black text-black">F</span><span className="text-lg font-black tracking-[.18em]">FORGE<span className="text-[#c6f36b]">.</span></span></a>
          <div className="hidden text-[10px] font-bold uppercase tracking-[.22em] text-white/35 sm:block">Creator tools <span className="mx-2 text-[#c6f36b]">/</span> Apparel studio</div>
          <a href="/" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/65 transition hover:border-white/30 hover:text-white"><ArrowLeft size={14}/> Back to marketplace</a>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-10 lg:px-10 lg:pt-14">
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c6f36b]/25 bg-[#c6f36b]/[.06] px-3 py-2 text-[9px] font-bold uppercase tracking-[.2em] text-[#c6f36b]"><Sparkles size={12}/> Make it yours</div><h1 className="text-4xl font-semibold tracking-[-.05em] sm:text-5xl">T-Shirt Design Studio<span className="text-[#c6f36b]">.</span></h1><p className="mt-3 max-w-xl text-sm leading-6 text-white/45">Choose your blank, add a creator design or upload your own artwork, then position it exactly how you want.</p></div>
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.15em] text-white/35"><span className="h-1.5 w-1.5 rounded-full bg-[#c6f36b]"/> Interactive demo studio</div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,.9fr)]">
          <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[#11151a]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7"><div><div className="text-[9px] font-bold uppercase tracking-[.2em] text-white/35">Live product preview</div><div className="mt-1 text-sm font-semibold">{model} · {selectedColor.name}</div></div><button onClick={resetPosition} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[10px] font-semibold text-white/55 hover:border-white/30 hover:text-white"><RotateCcw size={12}/> Reset artwork</button></div>
            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_rgba(198,243,107,.07),_transparent_58%)] px-4 py-8 sm:min-h-[590px]">
              <div className="absolute left-6 top-6 text-[9px] font-bold uppercase tracking-[.18em] text-white/20">Front view</div>
              <div className="relative w-full max-w-[470px]">
                <svg viewBox="0 0 520 560" className="h-auto w-full drop-shadow-[0_28px_35px_rgba(0,0,0,.38)]" role="img" aria-label={model + " in " + selectedColor.name}>
                  <defs><linearGradient id="teeShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffffff" stopOpacity=".13"/><stop offset="48%" stopColor="#000000" stopOpacity=".02"/><stop offset="100%" stopColor="#000000" stopOpacity=".22"/></linearGradient></defs>
                  <path d="M170 55 L220 35 Q260 72 300 35 L350 55 L470 115 L425 235 L365 207 L365 505 Q260 535 155 505 L155 207 L95 235 L50 115 Z" fill={selectedColor.value} stroke={selectedColor.border} strokeWidth="3" />
                  <path d="M220 36 Q260 102 300 36" fill="none" stroke={color === "white" ? "#c8c5bd" : "#08090a"} strokeOpacity=".35" strokeWidth="9"/>
                  <path d="M170 55 L220 35 Q260 72 300 35 L350 55 L470 115 L425 235 L365 207 L365 505 Q260 535 155 505 L155 207 L95 235 L50 115 Z" fill="url(#teeShade)"/>
                  <path d="M155 207 L155 505 M365 207 L365 505" stroke={selectedColor.border} strokeOpacity=".45" strokeWidth="2" fill="none"/>
                </svg>
                <div className="absolute flex max-w-[55%] items-center justify-center text-center" style={{ left: x + "%", top: y + "%", width: (scale * 1.45) + "px", minHeight: (scale * 1.05) + "px", transform: "translate(-50%, -50%)" }}>
                  {uploadUrl ? <img src={uploadUrl} alt="Your uploaded artwork" className="max-h-36 max-w-full object-contain drop-shadow" /> : <div className={`whitespace-pre-line font-black leading-[.9] tracking-[-.07em] drop-shadow ${color === "white" ? "text-[#17191b]" : "text-white"} `} style={{ fontSize: selectedDesign.kind === "symbol" ? scale * .72 : scale * .24 }}>{selectedDesign.label}</div>}
                </div>
              </div>
              <div className="absolute bottom-5 left-5 text-[9px] text-white/25">Preview is illustrative · Artwork placement is adjustable</div>
            </div>
            <div className="grid gap-4 border-t border-white/10 bg-[#0e1216] p-5 sm:grid-cols-3 sm:px-7">
              <label className="block"><span className="mb-2 block text-[9px] font-bold uppercase tracking-[.17em] text-white/35">Horizontal</span><input type="range" min="35" max="65" value={x} onChange={e=>setX(Number(e.target.value))} className="w-full accent-[#c6f36b]"/><span className="text-[10px] text-white/35">{x}%</span></label>
              <label className="block"><span className="mb-2 block text-[9px] font-bold uppercase tracking-[.17em] text-white/35">Vertical</span><input type="range" min="25" max="65" value={y} onChange={e=>setY(Number(e.target.value))} className="w-full accent-[#c6f36b]"/><span className="text-[10px] text-white/35">{y}%</span></label>
              <label className="block"><span className="mb-2 block text-[9px] font-bold uppercase tracking-[.17em] text-white/35">Artwork size</span><input type="range" min="65" max="150" value={scale} onChange={e=>setScale(Number(e.target.value))} className="w-full accent-[#c6f36b]"/><span className="text-[10px] text-white/35">{scale}%</span></label>
            </div>
          </section>

          <aside className="space-y-5">
            <section className="rounded-[24px] border border-white/10 bg-[#11151a] p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between"><h2 className="text-sm font-semibold">01 / Choose your tee</h2><Shirt size={17} className="text-[#c6f36b]"/></div>
              <div className="grid grid-cols-2 gap-2">
                {["Classic tee", "Oversized tee"].map(item=><button key={item} onClick={()=>setModel(item)} className={`rounded-xl border px-3 py-3 text-left text-xs font-semibold transition ${model===item?"border-[#c6f36b] bg-[#c6f36b]/[.08] text-[#c6f36b]":"border-white/10 text-white/55 hover:border-white/25"}`}>{item}{model===item&&<Check size={13} className="float-right"/>}</button>)}
              </div>
              <div className="mt-5"><div className="mb-3 text-[9px] font-bold uppercase tracking-[.17em] text-white/35">Color</div><div className="flex gap-3">{colors.map(item=><button key={item.id} onClick={()=>setColor(item.id)} aria-label={item.name} title={item.name} className={`grid h-10 w-10 place-items-center rounded-full border-2 transition ${color===item.id?"border-[#c6f36b] ring-4 ring-[#c6f36b]/10":"border-white/15"}`} style={{background:item.value}}>{color===item.id&&<Check size={15} className={item.id==="white"?"text-black":"text-white"}/>}</button>)}<span className="self-center text-xs text-white/45">{selectedColor.name}</span></div></div>
              <div className="mt-5"><div className="mb-3 text-[9px] font-bold uppercase tracking-[.17em] text-white/35">Size</div><div className="grid grid-cols-4 gap-2">{["S","M","L","XL"].map(item=><button key={item} onClick={()=>setSize(item)} className={`rounded-xl border py-3 text-xs font-bold transition ${size===item?"border-[#c6f36b] bg-[#c6f36b] text-black":"border-white/10 text-white/55 hover:border-white/25"}`}>{item}</button>)}</div></div>
            </section>

            <section className="rounded-[24px] border border-white/10 bg-[#11151a] p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between"><h2 className="text-sm font-semibold">02 / Add your artwork</h2><Sparkles size={17} className="text-[#c6f36b]"/></div>
              <div className="grid grid-cols-2 gap-2">
                {designs.map(item=><button key={item.id} onClick={()=>{setDesignId(item.id);setUploadUrl("");setUploadName("");}} className={`min-h-[92px] rounded-xl border p-3 text-left transition ${!uploadUrl&&designId===item.id?"border-[#c6f36b] bg-[#c6f36b]/[.06]":"border-white/10 bg-[#0d1115] hover:border-white/25"}`}><div className="flex h-9 items-center justify-center rounded-lg bg-white/[.04] text-sm font-black tracking-tight text-white">{item.kind==="symbol"?"✳":item.label.replace("\\n"," ")}</div><div className="mt-2 text-[11px] font-semibold">{item.name}</div><div className="mt-1 text-[9px] text-white/35">{item.creator}</div></button>)}
              </div>
              <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[.02] px-4 py-4 text-xs font-semibold text-white/60 transition hover:border-[#c6f36b]/60 hover:text-[#c6f36b]"><Upload size={15}/>{uploadName ? uploadName : "Upload your own image"}<input type="file" accept="image/*" onChange={handleUpload} className="hidden"/></label>
              <p className="mt-2 text-[9px] leading-4 text-white/30">PNG, JPG or WEBP · Max 8 MB. Your image stays in this browser demo.</p>
            </section>

            <section className="rounded-[24px] border border-white/10 bg-[#11151a] p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between"><h2 className="text-sm font-semibold">03 / Order details</h2><ShoppingBag size={17} className="text-[#c6f36b]"/></div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4"><div><div className="text-xs font-semibold">{model} · {selectedColor.name} · {size}</div><div className="mt-1 text-[10px] text-white/35">Custom print · Demo price</div></div><div className="text-lg font-semibold">€24.00</div></div>
              <div className="mt-4"><div className="mb-2 text-[9px] font-bold uppercase tracking-[.17em] text-white/35">Payment method</div><div className="grid grid-cols-2 gap-2"><button onClick={()=>setPayment("cod")} className={`rounded-xl border p-3 text-left ${payment==="cod"?"border-[#c6f36b] bg-[#c6f36b]/[.06]":"border-white/10"}`}><div className="text-xs font-semibold">Cash on delivery</div><div className="mt-1 text-[9px] text-white/35">Kosovo only · Demo</div></button><button onClick={()=>setPayment("card")} className={`rounded-xl border p-3 text-left ${payment==="card"?"border-[#c6f36b] bg-[#c6f36b]/[.06]":"border-white/10"}`}><div className="text-xs font-semibold">Card payment</div><div className="mt-1 text-[9px] text-white/35">Not activated yet</div></button></div></div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2"><input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="rounded-xl border border-white/10 bg-[#0d1115] px-3 py-3 text-xs outline-none placeholder:text-white/25 focus:border-[#c6f36b]/60"/><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone number" className="rounded-xl border border-white/10 bg-[#0d1115] px-3 py-3 text-xs outline-none placeholder:text-white/25 focus:border-[#c6f36b]/60"/><input value={city} onChange={e=>setCity(e.target.value)} placeholder="City" className="rounded-xl border border-white/10 bg-[#0d1115] px-3 py-3 text-xs outline-none placeholder:text-white/25 focus:border-[#c6f36b]/60 sm:col-span-2"/><input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Delivery address" className="rounded-xl border border-white/10 bg-[#0d1115] px-3 py-3 text-xs outline-none placeholder:text-white/25 focus:border-[#c6f36b]/60 sm:col-span-2"/></div>
              {notice&&<p className="mt-3 text-xs text-amber-300">{notice}</p>}
              <button onClick={submitOrder} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#c6f36b] px-5 py-4 text-xs font-black text-black transition hover:bg-[#d7ff82]">Porosit Maicën <ArrowRight size={15}/></button>
              <p className="mt-3 text-center text-[9px] leading-4 text-white/30">Demo only. No order is sent, no payment is collected and details are not saved.</p>
            </section>
          </aside>
        </div>
      </div>

      {showOrder&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5 backdrop-blur-sm"><div className="w-full max-w-md rounded-[26px] border border-white/10 bg-[#141a1f] p-7 shadow-2xl"><div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#c6f36b] text-black"><Check size={22}/></div><h2 className="mt-5 text-center text-2xl font-semibold">Design preview ready.</h2><p className="mt-2 text-center text-sm leading-6 text-white/45">Your {model.toLowerCase()} design is configured. This is a demo confirmation only — the marketplace does not yet submit orders or process payments.</p><div className="mt-6 rounded-xl bg-black/25 p-4 text-xs text-white/65"><div className="flex justify-between py-1"><span>Product</span><span>{model}</span></div><div className="flex justify-between py-1"><span>Color / size</span><span>{selectedColor.name} / {size}</span></div><div className="flex justify-between py-1"><span>Payment choice</span><span>{payment==="cod"?"Cash on delivery":"Card"}</span></div><div className="flex justify-between py-1"><span>Demo total</span><span>€24.00</span></div></div><button onClick={()=>setShowOrder(false)} className="mt-6 w-full rounded-full bg-[#c6f36b] px-5 py-3.5 text-xs font-black text-black">Back to studio</button></div></div>}
    </main>
  );
}
