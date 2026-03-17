import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import 'react-day-picker/dist/style.css';
import { LampDemo } from './components/ui/lamp';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Play, 
  Shield, 
  Star, 
  Users, 
  Stethoscope,
  ArrowRight,
  Instagram,
  Facebook,
  Linkedin,
  MessageCircle,
  Calendar,
  Heart,
  Activity,
  Zap,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/523336561823"
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ scale: 1.1 }}
    className="fixed bottom-6 left-6 z-[60] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl transition-transform"
  >
    <MessageCircle size={32} fill="currentColor" />
  </motion.a>
);

const BookingModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '16:00', '17:00', '18:00'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-clinic-dark/80 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-2xl glass-card p-8 rounded-3xl shadow-2xl border border-white/10 my-auto"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-clinic-cream/50 hover:text-clinic-cream z-10">
            <X size={24} />
          </button>
          
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-clinic-accent text-clinic-dark' : 'bg-white/10 text-clinic-cream/40'}`}>1</div>
            <div className="h-px flex-1 bg-white/10" />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-clinic-accent text-clinic-dark' : 'bg-white/10 text-clinic-cream/40'}`}>2</div>
          </div>

          {step === 1 ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-display font-bold mb-2">Selecciona Fecha y Hora</h3>
                <p className="text-clinic-cream/60">Elige el momento que mejor te convenga para tu visita.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex justify-center">
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    locale={es}
                    disabled={{ before: new Date() }}
                    modifiersClassNames={{
                      selected: 'bg-clinic-accent text-clinic-dark rounded-full font-bold',
                      today: 'text-clinic-accent font-bold underline'
                    }}
                    styles={{
                      caption: { color: 'var(--clinic-cream)' },
                      head_cell: { color: 'rgba(228, 227, 224, 0.4)', textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.1em' },
                      nav_button: { color: 'var(--clinic-accent)' }
                    }}
                  />
                </div>
                
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-clinic-accent">Horarios Disponibles</label>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 rounded-xl text-sm font-medium transition-all border ${selectedTime === time ? 'bg-clinic-accent text-clinic-dark border-clinic-accent' : 'bg-white/5 border-white/10 text-clinic-cream/70 hover:border-clinic-accent/50'}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  {selectedDate && selectedTime && (
                    <div className="p-4 bg-clinic-accent/10 rounded-xl border border-clinic-accent/20">
                      <p className="text-xs text-clinic-accent font-bold uppercase tracking-wider mb-1">Cita seleccionada:</p>
                      <p className="text-sm font-medium">{format(selectedDate, "EEEE d 'de' MMMM", { locale: es })} a las {selectedTime}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <button 
                disabled={!selectedDate || !selectedTime}
                onClick={() => setStep(2)}
                className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continuar
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <button onClick={() => setStep(1)} className="text-clinic-accent text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <ChevronRight size={14} className="rotate-180" /> Volver al calendario
                </button>
                <h3 className="text-3xl font-display font-bold mb-2">Tus Datos</h3>
                <p className="text-clinic-cream/60">Completa la información para confirmar tu reservación.</p>
              </div>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-clinic-accent">Nombre *</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-clinic-accent">Teléfono *</label>
                    <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent" required />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-clinic-accent">Email *</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent" required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-clinic-accent">Servicio de interés</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent appearance-none">
                    <option value="general">Odontología General</option>
                    <option value="ortodoncia">Ortodoncia</option>
                    <option value="estetica">Estética Dental</option>
                    <option value="implantes">Implantes</option>
                    <option value="facial">Estética Facial</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-clinic-accent">Comentario</label>
                  <textarea rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent" />
                </div>
                <button className="w-full btn-primary py-4">Confirmar Cita</button>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const Navbar = ({ onOpenBooking }: { onOpenBooking: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Ubicaciones', href: '#ubicaciones' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-clinic-dark/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-clinic-cream rounded-lg flex items-center justify-center">
            <span className="text-clinic-dark font-bold text-xl">V</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight leading-none">
              DENTIST
            </span>
            <span className="font-display font-bold text-sm tracking-[0.2em] text-clinic-accent leading-none">
              VIBLIORIO
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-clinic-cream/70 hover:text-clinic-cream transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onOpenBooking}
            className="text-sm font-bold px-6 py-2.5 rounded-full bg-clinic-accent text-clinic-dark hover:scale-105 transition-all"
          >
            Reservar
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-clinic-cream" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-clinic-dark border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => { setIsOpen(false); onOpenBooking(); }}
              className="w-full btn-primary mt-4"
            >
              Reservar Cita
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onOpenBooking }: { onOpenBooking: () => void }) => {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col md:flex-row items-center pt-24 overflow-hidden">
      <div className="flex-1 px-6 md:px-12 lg:px-24 z-10 py-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full border border-clinic-accent/30 text-clinic-accent text-xs font-bold uppercase tracking-widest mb-6">
            Centro de Odontología Integral y Estético en Zapopan
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8">
            ¡Somos sus guardianes de su <span className="text-clinic-accent italic">salud dental</span> y su sonrisa!
          </h1>
          <p className="text-lg md:text-xl text-clinic-cream/60 max-w-lg mb-10 leading-relaxed">
            En Dentist Vibliorio nos esforzamos por ayudar a nuestros pacientes a mantener una buena salud bucal y a lucir una sonrisa hermosa. Queremos que nuestros pacientes se sientan seguros y orgullosos de sus dientes. ¡Contáctanos!
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={onOpenBooking} className="btn-primary flex items-center gap-2">
              Agendar cita <ArrowRight size={18} />
            </button>
            <a 
              href="https://wa.me/523336561823" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-outline flex items-center gap-2"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      <div className="flex-1 relative w-full h-[500px] md:h-screen">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000" 
            alt="Clínica Dental Moderna" 
            className="w-full h-full object-cover grayscale opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-clinic-dark via-transparent to-transparent md:bg-gradient-to-l" />
        </motion.div>

        {/* Video Overlay Card */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute bottom-12 left-6 md:-left-12 glass-card p-4 rounded-2xl max-w-xs flex gap-4 items-center"
        >
          <div className="w-16 h-16 rounded-xl bg-clinic-accent flex items-center justify-center flex-shrink-0">
            <Play className="text-clinic-dark fill-current" size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-clinic-accent uppercase tracking-wider mb-1">Ver video</p>
            <p className="text-sm font-medium leading-tight">Conoce nuestra tecnología y equipo</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: 'Ortodoncia', desc: 'Desde brackets tradicionales hasta alineadores invisibles, corregimos la alineación dental para una sonrisa perfecta.', icon: <Zap /> },
    { title: 'Ortopedia Infantil', desc: 'Se centra en corregir problemas de crecimiento y desarrollo de la mandíbula y los dientes en niños pequeños.', icon: <Users /> },
    { title: 'Odontología Preventiva y General', desc: 'Mantén tus dientes y encías saludables, desde limpiezas dentales hasta tratamientos de caries, ofrecemos una gama completa de servicios para mantener tus dientes y encías saludables.', icon: <Stethoscope /> },
    { title: 'Periodoncia', desc: 'Tratamiento de las enfermedades de las encías y del hueso que sostiene los dientes.', icon: <Activity /> },
    { title: 'Implantología y Rehabilitación Oral', desc: 'Restauramos la función y la estética dental perdidas con implantes dentales y procedimientos de rehabilitación oral.', icon: <Shield /> },
    { title: 'Endodoncia', desc: 'Tratamos problemas de pulpa dental para salvar dientes dañados y aliviar el dolor, utilizamos procesos innovadores y a la medida.', icon: <Heart /> },
    { title: 'Estética Dental', desc: 'Mejora la apariencia de tus dientes con nuestros tratamientos de blanqueamiento dental, carillas y restauraciones estéticas.', icon: <Star /> },
    { title: 'Atención Especializada', desc: 'Servicios para niños, jóvenes y adultos, desde ortopedia infantil hasta servicios de urgencia, cuidamos de la salud bucal de toda la familia.', icon: <Users /> },
    { title: 'Servicios de Urgencia', desc: 'Entendemos que los problemas dentales pueden surgir en cualquier momento, atendemos emergencias dentales de manera rápida y efectiva.', icon: <Zap /> },
    { title: 'Colocación de Bótox y Ácido Hialurónico', desc: 'Además de nuestros servicios dentales, también ofrecemos procedimientos estéticos faciales que pueden ayudar a suavizar arrugas y líneas de expresión, así como a mejorar la apariencia general del rostro.', icon: <Star /> },
  ];

  return (
    <section id="servicios" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Nuestros Servicios</h2>
          <p className="text-clinic-cream/60 text-lg">
            Somos la clave para una sonrisa saludable y hermosa. Aquí encontrarás los tratamientos ideales para todos tus problemas dentales.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -10 }}
            className="glass-card p-8 rounded-3xl group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-clinic-cream/10 flex items-center justify-center text-clinic-accent mb-6 group-hover:bg-clinic-accent group-hover:text-clinic-dark transition-all">
              {service.icon}
            </div>
            <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
            <p className="text-clinic-cream/50 leading-relaxed">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="nosotros" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=1000" 
              alt="Dra. Carmen Pérez" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 glass-card p-8 rounded-3xl max-w-xs">
            <p className="text-4xl font-display font-bold text-clinic-accent mb-2">23+</p>
            <p className="text-sm font-medium text-clinic-cream/60 uppercase tracking-widest">Años de experiencia profesional</p>
          </div>
        </div>

        <div>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">ACERCA DE DENTIST VIBLIORIO</h2>
          <p className="text-xl text-clinic-accent italic mb-8">"Somos guardianes de tu salud dental y tu sonrisa."</p>
          
          <div className="space-y-6 text-clinic-cream/70 text-lg leading-relaxed">
            <p>
              Somos una clínica dental en Zapopan, Jalisco. Nos enorgullece ofrecer atención integral y personalizada a cada uno de nuestros pacientes, siempre teniendo en cuenta sus necesidades y objetivos.
            </p>
            <p>
              Trabajamos con equipos de última tecnología y técnicas de vanguardia para garantizar que nuestros pacientes reciban los mejores tratamientos posibles. Nos esforzamos por crear un ambiente acogedor y relajante.
            </p>
            <p>
              No solo nos preocupamos por la salud dental, sino también por la estética dental, ofreciendo blanqueamiento, carillas y restauraciones estéticas para lograr una salud general y una sonrisa hermosa.
            </p>
          </div>

          <div className="mt-12 p-8 rounded-3xl border border-white/10 bg-white/5">
            <h4 className="text-clinic-accent font-display font-bold text-xl mb-4">Dra. María del Carmen Florencia Pérez Ramírez</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-[10px] font-bold text-clinic-accent uppercase tracking-widest mb-1">Cédula Profesional</p>
                <p className="font-medium">0939597</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-clinic-accent uppercase tracking-widest mb-1">Estudios</p>
                <p className="font-medium">Médico Cirujano Dentista, UdeG (1984)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Locations = () => {
  const locations = [
    { 
      name: 'Consultorio Arcos', 
      address: 'Arco Vespaciano 1114, Arcos de Zapopan 1a Sección, Zapopan, Jalisco, 45130', 
      phone: '33-3656-1823',
      hours: 'Lun - Vie 10:00 - 14:00 y 16:00 - 20:00 hrs. Sáb 10:00 - 14:00'
    },
    { 
      name: 'Consultorio Calandrias', 
      address: 'Av. Calandrias 1769, Col Villa de la Loma, Zapopan, Jalisco, 45130', 
      phone: '33-3172-0939',
      hours: 'Lun - Vie 10:00 - 14:00 y 16:00 - 20:00 hrs. Sáb 10:00 - 14:00'
    },
    { 
      name: 'Consultorio Santa Lucía', 
      address: 'Carretera Nextipac 5141, Col. Prados Sta Lucia, Tesistán, Jalisco, 45200', 
      phone: '33-3834-9902',
      hours: 'Lun - Vie 10:00 - 14:00 y 16:00 - 20:00 hrs. Sáb 10:00 - 14:00'
    },
  ];

  return (
    <section id="ubicaciones" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">Contamos con tres consultorios</h2>
        <p className="text-clinic-cream/60">Encuentra la sucursal más cercana a ti en Zapopan.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {locations.map((loc, idx) => (
          <div key={idx} className="p-8 rounded-3xl border border-white/10 hover:border-clinic-accent/50 transition-all group flex flex-col">
            <MapPin className="text-clinic-accent mb-6 group-hover:scale-110 transition-transform" size={32} />
            <h3 className="text-2xl font-display font-bold mb-4">{loc.name}</h3>
            <p className="text-clinic-cream/60 mb-4 text-sm flex-grow">{loc.address}</p>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock size={16} className="text-clinic-accent" />
                <span className="text-clinic-cream/60">{loc.hours}</span>
              </div>
              <div className="flex items-center gap-2 font-bold">
                <Phone size={16} className="text-clinic-accent" />
                {loc.phone}
              </div>
              <a 
                href={`https://wa.me/52${loc.phone.replace(/-/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-clinic-accent hover:underline"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contacto" className="bg-black/40 pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-clinic-cream rounded-lg flex items-center justify-center">
                <span className="text-clinic-dark font-bold text-xl">V</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight leading-none">DENTIST</span>
                <span className="font-display font-bold text-sm tracking-[0.2em] text-clinic-accent leading-none">VIBLIORIO</span>
              </div>
            </div>
            <p className="text-clinic-cream/50 mb-8 leading-relaxed">
              Somos los guardianes de tu sonrisa. Aceptamos seguros dentales y estamos comprometidos a brindarte el tratamiento ideal.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-clinic-cream hover:text-clinic-dark transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-clinic-cream hover:text-clinic-dark transition-all"><Facebook size={18} /></a>
              <a href="https://wa.me/523336561823" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-clinic-cream hover:text-clinic-dark transition-all"><MessageCircle size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8">Horarios</h4>
            <ul className="space-y-4 text-clinic-cream/60 text-sm">
              <li className="flex justify-between">
                <span>Lun - Vie</span>
                <span className="text-clinic-cream">10:00 - 20:00</span>
              </li>
              <li className="text-[10px] text-clinic-accent uppercase tracking-widest -mt-2">
                Comida: 14:00 - 16:00
              </li>
              <li className="flex justify-between">
                <span>Sábado</span>
                <span className="text-clinic-cream">10:00 - 14:00</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span className="text-clinic-cream">Cerrado</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8">Contacto</h4>
            <ul className="space-y-6 text-clinic-cream/60">
              <li className="flex items-start gap-4">
                <Phone size={20} className="text-clinic-accent mt-1" />
                <div className="text-sm">
                  <p className="text-clinic-cream">33-3656-1823</p>
                  <p className="text-clinic-cream">33-3172-0939</p>
                  <p className="text-clinic-cream">33-3834-9902</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail size={20} className="text-clinic-accent mt-1" />
                <p className="text-clinic-cream break-all text-sm">carmen5602@yahoo.com.mx</p>
              </li>
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-clinic-accent mt-1" />
                <p className="text-clinic-cream text-sm">Arco Vespaciano 1114, Arcos de Zapopan 1a Sección, Zapopan, Jal.</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8">Newsletter</h4>
            <p className="text-clinic-cream/50 mb-6 text-sm">Regístrate y obtén información y promociones sobre nuestros servicios.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="text" 
                placeholder="Nombre" 
                className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-clinic-accent"
              />
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-2 flex-1 text-sm focus:outline-none focus:border-clinic-accent"
                />
                <button className="w-10 h-10 rounded-full bg-clinic-accent text-clinic-dark flex items-center justify-center hover:scale-110 transition-transform">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-clinic-cream/40">
            © 2026 Dentist Vibliorio. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-clinic-cream/40">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Amex</span>
            <span>Efectivo</span>
            <span>Transferencia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const CookieBanner = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-[60] max-w-sm"
    >
      <div className="glass-card p-6 rounded-3xl shadow-2xl">
        <h4 className="font-display font-bold mb-2">Nuestras cookies</h4>
        <p className="text-xs text-clinic-cream/60 mb-6 leading-relaxed">
          Usamos cookies para mejorar tu experiencia en nuestro sitio. Al continuar navegando, aceptas nuestro uso de cookies.
        </p>
        <div className="flex gap-3">
          <button onClick={() => setShow(false)} className="flex-1 py-2 rounded-full bg-clinic-cream text-clinic-dark text-xs font-bold hover:bg-clinic-accent transition-colors">
            Aceptar
          </button>
          <button onClick={() => setShow(false)} className="flex-1 py-2 rounded-full border border-white/10 text-xs font-bold hover:bg-white/5 transition-colors">
            Rechazar
          </button>
        </div>
        <button className="block w-full text-center mt-4 text-[10px] uppercase tracking-widest text-clinic-cream/40 hover:text-clinic-cream transition-colors">
          Configurar cookies
        </button>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-clinic-accent selection:text-clinic-dark">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        
        {/* Marquee or Stats Section */}
        <section className="py-12 border-y border-white/5 overflow-hidden whitespace-nowrap">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 items-center"
          >
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex items-center gap-8">
                <span className="text-2xl font-display font-bold uppercase tracking-tighter opacity-20">Salud Dental</span>
                <div className="w-2 h-2 rounded-full bg-clinic-accent opacity-40" />
                <span className="text-2xl font-display font-bold uppercase tracking-tighter opacity-20">Estética Facial</span>
                <div className="w-2 h-2 rounded-full bg-clinic-accent opacity-40" />
                <span className="text-2xl font-display font-bold uppercase tracking-tighter opacity-20">Ortodoncia</span>
                <div className="w-2 h-2 rounded-full bg-clinic-accent opacity-40" />
              </div>
            ))}
          </motion.div>
        </section>

        <Services />
        <About />
        
        {/* Testimonial/Quote Section */}
        <section className="py-24 px-6 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-12 leading-tight">
              "Mejora tus dientes y atrévete a sonreír. Somos la clave para una sonrisa saludable."
            </h2>
            <button onClick={() => setIsBookingOpen(true)} className="btn-primary">Agendar una consulta</button>
          </motion.div>
        </section>

        <Locations />

        <LampDemo />

        {/* Contact Form Section */}
        <section id="contacto-form" className="py-24 px-6 bg-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Mándanos un mensaje</h2>
              <p className="text-clinic-cream/60 text-lg mb-12">
                ¡Agenda una cita con nuestros especialistas y descubre cómo podemos ayudarte a alcanzar una sonrisa saludable y radiante!
              </p>
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-clinic-accent/10 flex items-center justify-center text-clinic-accent">
                    <CheckCircle2 size={24} />
                  </div>
                  <p className="font-medium">Aceptamos seguros dentales</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-clinic-accent/10 flex items-center justify-center text-clinic-accent">
                    <CheckCircle2 size={24} />
                  </div>
                  <p className="font-medium">Más de 23 años de experiencia</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-clinic-accent/10 flex items-center justify-center text-clinic-accent">
                    <CheckCircle2 size={24} />
                  </div>
                  <p className="font-medium">Tecnología de vanguardia</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-8 rounded-3xl">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-clinic-accent uppercase tracking-widest">Nombre *</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-clinic-accent uppercase tracking-widest">Teléfono *</label>
                    <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-clinic-accent uppercase tracking-widest">Email *</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-clinic-accent uppercase tracking-widest">Comentario</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clinic-accent" />
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="promo-form" className="w-4 h-4 rounded border-white/10 bg-white/5 text-clinic-accent focus:ring-clinic-accent" />
                  <label htmlFor="promo-form" className="text-xs text-clinic-cream/60">Me interesa recibir más información y promociones</label>
                </div>
                <button className="w-full btn-primary py-4">Enviar mensaje</button>
              </form>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&q=80&w=2000" 
              alt="Sonrisa Saludable" 
              className="w-full h-full object-cover grayscale opacity-20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-clinic-dark to-transparent" />
          </div>
          <div className="relative z-10 text-center px-6">
            <h2 className="text-6xl md:text-9xl font-display font-bold tracking-tighter mb-12">
              Tu sonrisa <br /> comienza aquí
            </h2>
            <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
              <div className="flex items-center gap-4 glass-card px-6 py-3 rounded-full">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-bold uppercase tracking-widest">Estamos atendiendo hoy</span>
              </div>
              <p className="text-clinic-cream/60 max-w-md text-sm">
                En nuestro cuidado, recibirás no solo tratamiento, sino también atención, apertura y apoyo en todo momento.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CookieBanner />
      <WhatsAppButton />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
