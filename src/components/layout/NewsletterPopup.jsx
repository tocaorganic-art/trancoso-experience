import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { toast } from "sonner";
import { dataClient } from "@/api/dataClient";

// Cadastro de newsletter: grava no Firestore (coleção experience_newsletter).
// Card não bloqueante, sem overlay e sem blur sobre a página.
const subscribeNewsletter = async ({ email, name }) => {
  await dataClient.entities.Newsletter.create({ email, nome: name });
  return { data: { success: true, message: "Cadastro realizado. Obrigado!" } };
};

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("newsletter_popup_seen")) return undefined;
    const timer = setTimeout(() => setIsOpen(true), 12000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("newsletter_popup_seen", "true");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Por favor, insira um e-mail válido.");
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await subscribeNewsletter({ email, name });
      if (response.data?.success) {
        toast.success(response.data.message);
        handleClose();
      } else {
        toast.error(response.data?.error || response.data?.details || "Erro ao cadastrar.");
      }
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message || "Erro ao cadastrar. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          aria-label="Cadastro de novidades"
          className="fixed bottom-4 left-4 right-4 z-[1000] rounded-2xl border p-5 shadow-2xl sm:left-auto sm:right-6 sm:max-w-sm"
          style={{ backgroundColor: "#F3E3D0", borderColor: "#241D16", color: "#241D16" }}
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar cadastro de novidades"
            className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <h2 className="pr-10 text-lg font-extrabold">Novidades da Toca</h2>
          <p className="mt-1 text-sm">Receba eventos e experiências em Trancoso por e-mail.</p>
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <label className="block text-sm font-semibold">
              Nome
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className="mt-1 min-h-[44px] w-full rounded-lg border bg-white px-3 text-base"
                style={{ borderColor: "#241D16" }}
              />
            </label>
            <label className="block text-sm font-semibold">
              E-mail
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="mt-1 min-h-[44px] w-full rounded-lg border bg-white px-3 text-base"
                style={{ borderColor: "#241D16" }}
              />
            </label>
            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[44px] w-full rounded-full px-5 font-extrabold disabled:opacity-60"
              style={{ backgroundColor: "#E8571A", color: "#0A0A0A" }}
            >
              {isSubmitting ? "Enviando..." : "Quero receber"}
            </button>
          </form>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
