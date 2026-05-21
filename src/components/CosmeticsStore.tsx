import { ShoppingBag, Sparkles, Check, Lock, Gift } from "lucide-react";
import { PlanetSkin } from "../types";

interface CosmeticsStoreProps {
  stardustBalance: number;
  equippedSkinId: string;
  unlockedSkinIds: string[];
  onUnlockSkin: (id: string, price: number) => void;
  onEquipSkin: (id: string) => void;
  skins: PlanetSkin[];
}

export default function CosmeticsStore({
  stardustBalance,
  equippedSkinId,
  unlockedSkinIds,
  onUnlockSkin,
  onEquipSkin,
  skins,
}: CosmeticsStoreProps) {
  return (
    <div id="cosmetics-store-main" className="space-y-6">
      
      {/* Header balance card */}
      <div className="bg-gradient-to-r from-violet-900/40 via-purple-900/30 to-slate-900/60 border border-violet-800/40 rounded-2xl p-6 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center border border-violet-500/20 text-violet-400">
            <Gift className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-display font-medium text-lg text-slate-100">Celestial Cosmetics Depot</h3>
            <p className="text-xs text-slate-400">Transform your living planet texture using earned Stardust credits.</p>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-violet-900/40 px-5 py-3 rounded-xl flex items-center gap-2.5 shadow-lg">
          <span className="text-lg animate-spin-slow">🪙</span>
          <div>
            <div className="text-[10px] text-slate-400 font-mono uppercase">Stardust Balance</div>
            <div className="text-xl font-display font-bold text-violet-300">{stardustBalance} <span className="text-xs font-normal">pts</span></div>
          </div>
        </div>
      </div>

      {/* Grid of Planet Cosmetics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skins.map((skin) => {
          const isUnlocked = unlockedSkinIds.includes(skin.id);
          const isEquipped = equippedSkinId === skin.id;
          const canAfford = stardustBalance >= skin.price;

          return (
            <div
              key={skin.id}
              id={`skin-card-${skin.id}`}
              className={`bg-slate-900/60 border rounded-2xl p-5 flex flex-col justify-between transition-all ${
                isEquipped
                  ? "border-violet-500/80 bg-slate-905 shadow-md shadow-violet-500/5 scale-[1.01]"
                  : "border-slate-800/80 hover:border-slate-700/60"
              }`}
            >
              <div>
                {/* Skin Miniature Orb Preview */}
                <div className="relative w-full h-32 bg-slate-950 rounded-xl border border-slate-900 mb-4 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
                  
                  {/* Glowing core atmosphere */}
                  <div className={`absolute w-16 h-16 rounded-full bg-gradient-to-tr ${skin.gradient} border border-slate-800 animate-float-cosmic flex items-center justify-center shadow-lg`}>
                    <span className="text-white text-md select-none opacity-40">✦</span>
                    
                    {/* Glowing outer halo */}
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-tr ${skin.gradient} filter blur-md opacity-50 -z-10`} />
                  </div>
                </div>

                <div className="flex items-center justify-between mb-15">
                  <h4 className="font-display font-medium text-sm text-slate-200">{skin.name}</h4>
                  <span className="text-[10px] uppercase font-mono tracking-wider bg-slate-800 px-2 py-0.5 rounded border border-slate-700 text-slate-400">
                    Texture
                  </span>
                </div>
                <p className="text-xs text-slate-400 italic mt-1.5">{skin.texturePattern}</p>
              </div>

              {/* Purchase action area */}
              <div className="mt-5 pt-4 border-t border-slate-800/60">
                {isEquipped ? (
                  <button
                    id={`btn-equipped-${skin.id}`}
                    disabled
                    className="w-full bg-slate-950 border border-slate-800 text-violet-400 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-not-allowed"
                  >
                    <Check className="w-4 h-4" />
                    <span>Equipped Atmosphere</span>
                  </button>
                ) : isUnlocked ? (
                  <button
                    id={`btn-equip-${skin.id}`}
                    onClick={() => onEquipSkin(skin.id)}
                    className="w-full bg-violet-950/60 hover:bg-violet-900/80 border border-violet-800/50 hover:border-violet-700 text-slate-200 py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Equip Planet style</span>
                  </button>
                ) : (
                  <button
                    id={`btn-purchase-${skin.id}`}
                    onClick={() => onUnlockSkin(skin.id, skin.price)}
                    disabled={!canAfford}
                    className={`w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all border ${
                      canAfford
                        ? "bg-violet-600 hover:bg-violet-500 text-white border-transparent shadow shadow-violet-600/20"
                        : "bg-slate-950 text-slate-500 border-slate-900 cursor-not-allowed"
                    }`}
                  >
                    {canAfford ? (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Unlock for 🪙 {skin.price} pts</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-slate-600" />
                        <span>Requires 🪙 {skin.price} pts</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer support card */}
      <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 text-center">
        <p className="text-xs text-slate-500 italic max-w-lg mx-auto leading-normal">
          ✦ Keep claiming daily points! Each time you lock an emotional star vector, +50 Stardust aligns with your orbit. Rare cosmetic skins update with monthly cosmic cycles.
        </p>
      </div>

    </div>
  );
}
