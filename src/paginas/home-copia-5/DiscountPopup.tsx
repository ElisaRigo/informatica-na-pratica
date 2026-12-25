import { useEffect, useRef, useState } from "react";
import { LockKeyhole, ShieldCheck, Infinity as InfinityIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { HOME_DISCOUNT_EVENT, acceptDiscount } from "./discountCheckout";
import "./discount-popup.css";

export function DiscountPopup() {
  const [open, setOpen] = useState(false);
  const ownsHistory = useRef(false);
  const trigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const show = () => {
      if (ownsHistory.current) return;
      trigger.current = document.activeElement as HTMLElement;
      window.history.pushState({ ...window.history.state, homeDiscount: true }, "");
      ownsHistory.current = true;
      setOpen(true);
    };
    const back = () => { ownsHistory.current = false; setOpen(false); };
    window.addEventListener(HOME_DISCOUNT_EVENT, show);
    window.addEventListener("popstate", back);
    return () => {
      window.removeEventListener(HOME_DISCOUNT_EVENT, show);
      window.removeEventListener("popstate", back);
    };
  }, []);
  const close = () => {
    setOpen(false);
    if (ownsHistory.current) { ownsHistory.current = false; window.history.back(); }
  };
  return (
    <Dialog open={open} onOpenChange={(value) => !value && close()}>
      <DialogContent className="hc5-discount-popup" onOpenAutoFocus={(event) => event.preventDefault()} onCloseAutoFocus={(event) => { event.preventDefault(); trigger.current?.focus({ preventScroll: true }); }}>
        <div className="hc5-discount-banner">ESPECIAL DE NATAL</div>
        <div className="hc5-discount-body">
          <div className="hc5-discount-title"><span aria-hidden="true">🎁</span><DialogTitle>Tenho um presente<br />para você!</DialogTitle></div>
          <DialogDescription className="hc5-discount-intro">Quero ajudar você a realizar o sonho de aprender informática e começar 2027 com mais confiança e independência!</DialogDescription>
          <div className="hc5-discount-card">
            <p className="hc5-discount-ribbon">Você ganhou R$ 100 de desconto!</p>
            <div className="hc5-discount-price">
              <p>De <s>R$ 297,00</s> por apenas</p>
              <strong>R$ 197,00</strong>
              <p className="hc5-discount-installments">ou até <b>12x de R$ 20,37</b> no cartão</p>
              <p className="hc5-discount-limited">Condição por tempo limitado</p>
            </div>
          </div>
          <p className="hc5-discount-included">Curso completo + suporte + acesso vitalício</p>
          <p className="hc5-discount-signature">Com carinho, Profª Elisa 💙</p>
          <button type="button" className="hc5-discount-accept" onClick={acceptDiscount}>QUERO APROVEITAR MEU PRESENTE</button>
          <div className="hc5-discount-trust" aria-label="Segurança e benefícios da oferta">
            <span><LockKeyhole aria-hidden="true" /><span>Compra <br />segura</span></span>
            <span><ShieldCheck aria-hidden="true" /><span>Garantia <br />de 7 dias</span></span>
            <span><InfinityIcon aria-hidden="true" /><span>Acesso <br />vitalício</span></span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
