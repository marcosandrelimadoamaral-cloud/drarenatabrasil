/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Heart, Star, Coffee, MessageCircle, Calendar, Stethoscope, Instagram, Facebook, X, CheckCircle2 } from 'lucide-react';

const WHATSAPP_LINK = "https://api.whatsapp.com/send/?phone=5522992184000&text=Ol%C3%A1%2C+Dra.+Renata%21+Vim+pelo+seu+site+e+gostaria+de+agendar+minha+primeira+consulta+gratuita.&type=phone_number&app_absent=0";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  );
}

const Lightbox = ({ image, onClose }: { image: string | null, onClose: () => void }) => {
  if (!image) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm" onClick={onClose}>
      <button className="absolute top-4 right-4 text-white/70 hover:text-white p-2 transition-colors" onClick={onClose}>
        <X size={32} />
      </button>
      <img src={image} alt="Ampliada" className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl" onClick={(e) => e.stopPropagation()} />
    </div>
  );
};

const BeforeAfterCard = ({ before, after, onClick }: { before: string, after: string, onClick: (img: string) => void }) => (
  <div className="flex flex-col h-64 sm:h-80 cursor-pointer overflow-hidden rounded-xl shadow-sm border border-gray-100 group" onClick={() => onClick(after)}>
    <div className="relative h-1/2 w-full overflow-hidden">
      <img src={before} alt="Antes" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded backdrop-blur-sm">Antes</div>
    </div>
    <div className="relative h-1/2 w-full border-t-2 border-white overflow-hidden">
      <img src={after} alt="Depois" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded backdrop-blur-sm">Depois</div>
    </div>
  </div>
);

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-emerald-200 selection:text-emerald-900">
      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

      {/* 1. HERO */}
      <section className="pt-10 pb-16 px-4 max-w-md mx-auto sm:max-w-xl md:max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">Dra. Renata Brasil</h1>
          <p className="text-sm text-gray-500 uppercase tracking-[0.2em] mt-3 font-medium">Cirurgiã-Dentista</p>
        </div>
        
        <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-10 aspect-[4/5] sm:aspect-square md:aspect-[16/9] border border-gray-100">
          <img src="https://i.imgur.com/LnyjRJ2.jpeg" alt="Dra. Renata Brasil" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>

        <div className="text-center px-2">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900 mb-5 leading-tight">
            Eu sou a Dra. Renata Brasil, sua dentista em Araruama.
          </h2>
          <p className="text-gray-600 mb-10 text-lg leading-relaxed max-w-2xl mx-auto">
            Recupere sua saúde bucal e a confiança do seu sorriso com um atendimento humanizado, seguro e focado no seu bem-estar.
          </p>
          
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-semibold text-lg transition-all transform hover:-translate-y-1 shadow-lg shadow-green-500/25">
            <MessageCircle className="mr-2.5" size={24} />
            Agendar primeira consulta gratuita
          </a>
          <p className="text-sm text-gray-500 mt-4 flex items-center justify-center gap-1.5 font-medium">
            <CheckCircle2 size={16} className="text-emerald-500" /> Resposta rápida • Sem compromisso
          </p>
        </div>
      </section>

      {/* 2. QUEM SOU EU */}
      <section className="py-20 bg-stone-50 px-4 border-y border-stone-100">
        <div className="max-w-md mx-auto sm:max-w-xl md:max-w-5xl md:flex md:items-center md:gap-16">
          <div className="relative rounded-3xl overflow-hidden shadow-xl mb-10 md:mb-0 md:w-1/2 aspect-[4/5] md:aspect-square border border-white">
            <img src="https://i.imgur.com/P4QoQA6.jpeg" alt="Dra. Renata Brasil no consultório" className="w-full h-full object-cover" />
          </div>
          <div className="md:w-1/2">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-900 mb-6">Muito prazer!</h2>
            <div className="space-y-5 text-gray-600 leading-relaxed text-lg">
              <p>
                Sou formada em Odontologia pela Universidade Federal Fluminense (UFF) e especialista em Endodontia. Meu propósito é desmistificar o tratamento odontológico, oferecendo um cuidado gentil, transparente e sem dor.
              </p>
              <p>
                Acredito que cada sorriso tem uma história única, e estou aqui para cuidar da sua com o máximo de dedicação e respeito.
              </p>
            </div>
            <ul className="mt-10 space-y-4">
              {[
                "Especialista em Endodontia",
                "Graduada pela UFF - Nova Friburgo",
                "Atendimento humanizado e sem pressa",
                "Foco total no seu conforto e bem-estar"
              ].map((item, i) => (
                <li key={i} className="flex items-start bg-white p-4 rounded-2xl shadow-sm border border-stone-100">
                  <CheckCircle2 className="text-emerald-500 mr-3 shrink-0 mt-0.5" size={22} />
                  <span className="text-gray-800 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. RESULTADOS REAIS */}
      <section className="py-20 px-4 max-w-md mx-auto sm:max-w-xl md:max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-900 mb-4">Resultados Reais</h2>
          <p className="text-gray-600 text-lg">Transformações que devolvem a autoestima e a saúde.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {/* Before/After pairs */}
          <BeforeAfterCard before="https://i.imgur.com/sZsNUlb.jpeg" after="https://i.imgur.com/zpQW8sI.jpeg" onClick={setLightboxImage} />
          <BeforeAfterCard before="https://i.imgur.com/npi2aUj.jpeg" after="https://i.imgur.com/lffXTsI.jpeg" onClick={setLightboxImage} />
          <BeforeAfterCard before="https://i.imgur.com/IyEYoTo.jpeg" after="https://i.imgur.com/0mq87LN.jpeg" onClick={setLightboxImage} />
          <BeforeAfterCard before="https://i.imgur.com/gUa7vQC.jpeg" after="https://i.imgur.com/rmGvNYD.jpeg" onClick={setLightboxImage} />
          
          {/* Single results */}
          {[
            "https://i.imgur.com/bQNW3ef.jpeg",
            "https://i.imgur.com/lpJbCs9.jpeg",
            "https://i.imgur.com/p7JoqYi.jpeg",
            "https://i.imgur.com/Y0CjChv.jpeg",
            "https://i.imgur.com/WPHLbK0.jpeg",
            "https://i.imgur.com/wC51pik.jpeg"
          ].map((img, i) => (
            <div key={i} className="aspect-square rounded-xl overflow-hidden shadow-sm cursor-pointer border border-gray-100 group" onClick={() => setLightboxImage(img)}>
              <img src={img} alt={`Resultado ${i+1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400 text-center mt-8 font-medium">* Resultados podem variar de pessoa para pessoa.</p>
      </section>

      {/* 4. POR QUE CONFIAR EM MIM? */}
      <section className="py-24 bg-gray-900 text-white px-4">
        <div className="max-w-md mx-auto sm:max-w-xl md:max-w-5xl">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-center mb-16">Por que confiar em mim?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {[
              { icon: ShieldCheck, title: "Avaliação Honesta", desc: "Transparência total sobre o que você realmente precisa, sem empurrar tratamentos desnecessários." },
              { icon: Heart, title: "Atendimento Humanizado", desc: "Escuta ativa e cuidado com o seu conforto em todas as etapas do tratamento." },
              { icon: Star, title: "Foco no Resultado Real", desc: "Técnicas modernas e seguras para garantir a durabilidade e a estética do seu sorriso." },
              { icon: Coffee, title: "Ambiente Acolhedor", desc: "Um consultório preparado para você relaxar e se sentir em casa, sem ansiedade." }
            ].map((item, i) => (
              <div key={i} className="bg-gray-800/50 p-8 rounded-3xl border border-gray-700/50 flex flex-col items-start transition-colors hover:bg-gray-800">
                <div className="bg-gray-700/50 p-4 rounded-2xl mb-6 text-emerald-400">
                  <item.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-100">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA INTERMEDIÁRIO */}
      <section className="py-20 px-4 text-center max-w-md mx-auto sm:max-w-xl">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-900 mb-6 leading-tight">Dê o primeiro passo para o sorriso que você merece.</h2>
        <p className="text-gray-600 mb-10 text-lg">Agende sua avaliação sem custo e descubra como posso te ajudar a sorrir com confiança novamente.</p>
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-semibold text-lg transition-all transform hover:-translate-y-1 shadow-lg shadow-green-500/25">
          <MessageCircle className="mr-2.5" size={24} />
          Quero minha consulta gratuita
        </a>
      </section>

      {/* 6. COMO FUNCIONA */}
      <section className="py-24 bg-stone-50 px-4 border-y border-stone-100">
        <div className="max-w-md mx-auto sm:max-w-xl md:max-w-5xl">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-center text-gray-900 mb-16">Como funciona a primeira consulta?</h2>
          <div className="space-y-12 md:space-y-0 md:grid md:grid-cols-3 md:gap-12 relative">
            <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-0.5 bg-stone-200 -z-10"></div>
            
            {[
              { step: "1", icon: MessageCircle, title: "Contato via WhatsApp", desc: "Clique no botão e fale diretamente com a nossa equipe de forma rápida." },
              { step: "2", icon: Calendar, title: "Agendamento", desc: "Escolha o melhor dia e horário para a sua visita ao consultório." },
              { step: "3", icon: Stethoscope, title: "Avaliação Gratuita", desc: "Venha ao consultório para uma análise completa e sem compromisso." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center relative">
                <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center text-emerald-600 mb-6 border-4 border-stone-50 relative z-10">
                  <item.icon size={32} strokeWidth={1.5} />
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-gray-900 text-white rounded-full text-sm font-bold flex items-center justify-center shadow-sm">{item.step}</div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MAIS PROVAS (BASTIDORES) */}
      <section className="py-20 px-4 max-w-md mx-auto sm:max-w-xl md:max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-900 mb-4">Um pouco mais sobre mim</h2>
          <p className="text-gray-600 text-lg">Além do consultório, dedicação e amor pelo que faço.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { img: "https://i.imgur.com/4a1XwFV.jpeg", caption: "Foco e precisão em cada detalhe do seu tratamento" },
            { img: "https://i.imgur.com/r6fQXnN.jpeg", caption: "Cuidado e dedicação no dia a dia do consultório" },
            { img: "https://i.imgur.com/OUIX90g.jpeg", caption: "DPX 2026: Imersão em IA e novas tecnologias na saúde" },
            { img: "https://i.imgur.com/CZDWwiE.jpeg", caption: "Disciplina e saúde: cuidando de mim para cuidar de você" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col gap-4 group">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-md border border-gray-100">
                <img src={item.img} alt={item.caption} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="text-center text-gray-600 font-serif italic text-lg">"{item.caption}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="py-24 px-4 bg-emerald-900 text-white text-center">
        <div className="max-w-md mx-auto sm:max-w-xl md:max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6 leading-tight">Pronto para transformar o seu sorriso?</h2>
          <p className="text-emerald-100 mb-12 text-xl max-w-2xl mx-auto">Agende agora sua primeira consulta gratuita e dê o primeiro passo para a sua melhor versão.</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full sm:w-auto px-10 py-5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-semibold text-xl transition-all transform hover:-translate-y-1 shadow-2xl shadow-black/30">
            <MessageCircle className="mr-3" size={28} />
            Agendar minha consulta gratuita
          </a>
        </div>
      </section>

      {/* 9. RODAPÉ */}
      <footer className="bg-gray-950 text-gray-400 py-16 px-4 text-center">
        <div className="max-w-md mx-auto sm:max-w-xl">
          <h3 className="font-serif text-3xl text-white mb-2">Dra. Renata Brasil</h3>
          <p className="mb-8 text-lg">Cirurgiã-Dentista • Endodontia</p>
          
          <div className="flex justify-center gap-8 mb-12">
            <a href="https://www.instagram.com/renatabrasildentista/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors p-2">
              <Instagram size={28} />
            </a>
            <a href="https://www.tiktok.com/@renata.brasil.den" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors p-2">
              <TikTokIcon className="w-7 h-7" />
            </a>
            <a href="https://www.facebook.com/renatabrasildentista/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors p-2">
              <Facebook size={28} />
            </a>
          </div>

          <div className="text-sm space-y-2 border-t border-gray-800 pt-10">
            <p>Av. Brasil, 10 - Sala 703 - Centro</p>
            <p>Araruama - RJ, 28970-000</p>
            <p className="mt-6 text-gray-600">&copy; {new Date().getFullYear()} Dra. Renata Brasil. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

