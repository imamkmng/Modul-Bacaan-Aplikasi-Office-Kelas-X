import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, FileText, TableProperties, Presentation, 
  ChevronRight, AlignLeft, Type, List,
  BarChart3, PieChart, Calculator, Minimize2, Link, Image as ImageIcon, LayoutTemplate,
  Search, X
} from 'lucide-react';

const Hotspot = ({ top, left, title, description, color }: { top: string, left: string, title: string, description: string, color: 'blue' | 'green' | 'orange' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const colorMap = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    orange: 'bg-orange-500',
  };
  const textColorMap = {
    blue: 'text-blue-700',
    green: 'text-green-700',
    orange: 'text-orange-700',
  };
  
  return (
    <div className="absolute z-30 flex justify-center" style={{ top, left, transform: 'translate(-50%, -50%)' }}>
       <button 
         onClick={() => setIsOpen(!isOpen)}
         onMouseEnter={() => setIsOpen(true)}
         onMouseLeave={() => setIsOpen(false)}
         className={`relative w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-bold text-sm ring-4 ring-white shadow-md cursor-pointer transition-transform hover:scale-110 ${colorMap[color]} text-white`}
       >
         <span className="absolute w-full h-full rounded-full animate-ping opacity-50 bg-inherit" />
         <span className="relative z-10">+</span>
       </button>
       <AnimatePresence>
         {isOpen && (
           <motion.div 
             initial={{ opacity: 0, scale: 0.9, y: 5 }}
             animate={{ opacity: 1, scale: 1, y: 0 }}
             exit={{ opacity: 0, scale: 0.9, y: 5 }}
             className="absolute top-10 w-48 sm:w-56 bg-white p-3 sm:p-4 rounded-xl shadow-2xl border border-neutral-100 pointer-events-auto"
             style={{ zIndex: 40 }}
           >
              <div className={`font-bold mb-1 ${textColorMap[color]} text-sm leading-tight`}>{title}</div>
              <div className="text-xs text-neutral-600 leading-relaxed font-medium mt-1">{description}</div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-b-8 border-transparent border-b-white"></div>
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  )
};

const TopicCard = ({ topic, activeChapter, index }: any) => {
  const [showCase, setShowCase] = useState(false);
  const TopicIcon = topic.icon;
  const gradientToColor = 
    activeChapter.id === 'word' ? 'to-blue-50' : 
    activeChapter.id === 'excel' ? 'to-green-50' : 
    'to-orange-50';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative bg-neutral-50 rounded-2xl p-6 md:p-8 hover:bg-white hover:shadow-lg transition-all duration-300 border border-neutral-100"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent ${gradientToColor} opacity-0 group-hover:opacity-100 rounded-bl-full transition-opacity duration-500`} />
      
      <div className="flex items-start gap-5 relative z-10">
        <div className={`p-3 rounded-xl bg-white shadow-sm shrink-0 ${activeChapter.textColor}`}>
          <TopicIcon className="w-6 h-6" />
        </div>
        <div className="w-full">
          <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-neutral-800 transition-colors">
            {topic.title}
          </h3>
          <p className="text-neutral-600 mb-4 leading-relaxed">
            {topic.content}
          </p>
          
          {topic.details && topic.details.length > 0 && (
            <ul className="space-y-3 mb-4">
              {topic.details.map((detail: string, idx: number) => (
                <li key={idx} className="flex flex-col sm:flex-row sm:items-start gap-2 text-neutral-700">
                  <ChevronRight className={`w-5 h-5 shrink-0 ${activeChapter.textColor} mt-0.5`} />
                  <span className="leading-relaxed">{detail}</span>
                </li>
              ))}
            </ul>
          )}

          {topic.tip && (
            <div className={`mt-5 p-4 rounded-xl ${activeChapter.lightColor} border ${activeChapter.borderColor}`}>
              <p className={`text-sm font-medium ${activeChapter.textColor} flex gap-2 items-start`}>
                <span className="text-xl">💡</span>
                <span>{topic.tip}</span>
              </p>
            </div>
          )}

          {topic.contohKasus && (
            <div className="mt-5 pt-5 border-t border-neutral-200/60">
              <button 
                onClick={() => setShowCase(!showCase)}
                className={`flex items-center gap-1.5 text-sm font-bold ${activeChapter.textColor} hover:opacity-80 transition-opacity outline-none`}
              >
                <span>{showCase ? 'Tutup Contoh Kasus' : 'Lihat Contoh Kasus'}</span>
                <ChevronRight className={`w-4 h-4 transition-transform ${showCase ? 'rotate-90' : ''}`} />
              </button>
              <AnimatePresence>
                {showCase && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={`mt-3 p-4 rounded-xl text-sm leading-relaxed ${activeChapter.lightColor} text-neutral-800 border ${activeChapter.borderColor} shadow-inner`}>
                      <span className="font-bold mr-1 block sm:inline">Contoh Real KTI: </span> 
                      {topic.contohKasus}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
};

const WordSimulation = () => {
  const [margins, setMargins] = useState({ top: 2, left: 2, bottom: 2, right: 2 });
  
  const isCorrect = margins.top === 3 && margins.left === 4 && margins.bottom === 3 && margins.right === 3;

  return (
    <div className="flex flex-col md:flex-row gap-8 items-center bg-blue-50/50 p-6 rounded-2xl border border-blue-100 mt-12 w-full max-w-4xl mx-auto shadow-sm">
      <div className="flex-1 w-full space-y-4">
        <h4 className="font-bold text-blue-900 text-xl flex items-center gap-2">
          <span>📏</span> Simulasi Margin Kertas
        </h4>
        <p className="text-sm text-blue-700 mb-4">Geser untuk menemukan kombinasi standar Margin KTI (3-4-3-3)</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {['top', 'left', 'bottom', 'right'].map(dir => (
            <div key={dir} className="flex flex-col gap-2 bg-white p-3 rounded-xl border border-blue-100 shadow-sm">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-neutral-600 capitalize">
                  {dir === 'top' ? 'Atas' : dir === 'left' ? 'Kiri' : dir === 'bottom' ? 'Bawah' : 'Kanan'}
                </label>
                <span className="text-sm font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded">{margins[dir as keyof typeof margins]} cm</span>
              </div>
              <input 
                type="range" 
                min="1" max="5" step="1" 
                value={margins[dir as keyof typeof margins]} 
                onChange={(e) => setMargins({...margins, [dir]: parseInt(e.target.value)})}
                className="w-full accent-blue-600 outline-none"
              />
            </div>
          ))}
        </div>
        
        <AnimatePresence>
          {isCorrect && (
            <motion.div 
              initial={{ opacity: 0, height: 0, marginTop: 0 }} 
              animate={{ opacity: 1, height: 'auto', marginTop: 16 }} 
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="p-4 bg-green-100 text-green-800 rounded-xl text-sm font-bold flex items-center gap-3 border border-green-200 overflow-hidden"
            >
              <div className="bg-green-200 p-2 rounded-lg text-lg">✅</div>
              <div>
                <span className="block text-green-900">Mantap!</span>
                <span className="font-medium">Margin 3-4-3-3 sudah sesuai dengan standar KTI!</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="shrink-0 w-48 h-[270px] bg-white shadow-xl border border-neutral-200 relative flex flex-col mx-auto rounded-sm mt-4 md:mt-0">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-sm">
          <div 
            className="absolute top-0 bottom-0 left-0 transition-all duration-300" 
            style={{ width: `${margins.left * 10}%`}}
          >
            <div className="w-full h-full bg-[url('https://transparenttextures.com/patterns/diagonal-stripes.png')] bg-repeat opacity-5 absolute" />
            <div className="w-full h-full bg-blue-900/5 absolute border-r border-blue-900/10" />
            <div className="text-[10px] text-blue-900/50 font-bold rotate-90 origin-left ml-4 mt-16 whitespace-nowrap">Area Penjilidan</div>
          </div>
        </div>
        
        <Hotspot top="50%" left="15%" color="blue" title="Area Penjilidan (4cm)" description="Sisi tepi ini perlu jarak ekstra. Saat dicetak, area ini akan terpakai untuk jilidan lakban/spiral." />
        <Hotspot top="30%" left="50%" color="blue" title="Spasi 1.5 Baris" description="Ruang untuk memberi 'napas' pada mata pembaca saat menatap laporan setebal 50+ bab." />

        <div 
          className="bg-neutral-50 flex-1 border-2 border-blue-300 border-dashed transition-all duration-300 relative rounded flex flex-col justify-between p-2 overflow-hidden shadow-inner"
          style={{
             marginTop: `${margins.top * 5}%`,
             marginBottom: `${margins.bottom * 5}%`,
             marginLeft: `${margins.left * 10}%`,
             marginRight: `${margins.right * 10}%`,
          }}
        >
          <div className="space-y-1.5 w-full">
            <div className="h-2 w-3/4 bg-blue-200 rounded-full" />
            <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
            <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
            <div className="h-1.5 w-5/6 bg-neutral-200 rounded-full" />
            <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
          </div>
          <div className="space-y-1.5 w-full">
            <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
            <div className="h-1.5 w-4/5 bg-neutral-200 rounded-full" />
            <div className="h-1.5 w-1/2 bg-neutral-200 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ExcelSimulation = () => {
  const [data, setData] = useState([75, 90, 85]);
  
  const sum = data.reduce((a, b) => a + b, 0);
  const avg = Math.round((sum / data.length) * 10) / 10;
  const max = Math.max(...data, 100);

  return (
    <div className="flex flex-col md:flex-row gap-8 items-stretch bg-green-50/50 p-6 rounded-2xl border border-green-100 mt-12 w-full max-w-4xl mx-auto shadow-sm">
      <div className="flex-1 w-full flex flex-col">
        <h4 className="font-bold text-green-900 text-xl flex items-center gap-2 mb-2">
          <span>📊</span> Simulasi Data ke Grafik
        </h4>
        <p className="text-sm text-green-700 mb-4">Ubah angka pada tabel dan lihat nilai Sum, Average, serta grafik berubah secara otomatis.</p>
        
        <div className="bg-white rounded-xl border border-green-200 overflow-hidden shadow-sm flex-1">
          <table className="w-full text-sm">
            <thead className="bg-green-100 text-green-900">
              <tr>
                <th className="py-3 px-4 text-left font-semibold">Subjek</th>
                <th className="py-3 px-4 text-center font-semibold">Nilai</th>
              </tr>
            </thead>
            <tbody>
              {['Sains', 'Teknologi', 'Seni'].map((subj, i) => (
                <tr key={subj} className="border-t border-green-50 hover:bg-green-50/50 transition-colors">
                  <td className="py-3 px-4 font-medium text-neutral-700">{subj}</td>
                  <td className="py-2 px-4 text-center">
                    <input 
                      type="number" 
                      min="0" max="100" 
                      value={data[i]}
                      onChange={(e) => {
                        const newData = [...data];
                        newData[i] = parseInt(e.target.value) || 0;
                        setData(newData);
                      }}
                      className="w-16 md:w-20 text-center border-2 border-green-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 rounded-lg py-1 px-2 font-bold text-green-800 outline-none transition-all"
                    />
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-green-200 font-bold bg-green-50/80 text-green-900">
                <td className="py-3 px-4">TOTAL (SUM)</td>
                <td className="py-3 px-4 text-center">{sum}</td>
              </tr>
              <tr className="border-t border-green-200 font-bold bg-blue-50/80 text-blue-900">
                <td className="py-3 px-4">RATA-RATA (AVERAGE)</td>
                <td className="py-3 px-4 text-center">{avg}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="flex-1 w-full bg-white rounded-xl border border-green-200 p-5 shadow-sm flex flex-col justify-end mt-4 md:mt-0 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full opacity-50 pointer-events-none" />
        
        <Hotspot top="15%" left="80%" color="green" title="Judul Grafik" description="Judul yang sangat mendetail (mis. 'Distribusi Nilai Ekstrakurikuler Responden') untuk langsung dipahami penguji." />
        <Hotspot top="55%" left="50%" color="green" title="Data Labels Konkrit" description="Angka label memastikan pembaca tidak perlu mengawang tinggi batang demi sebuah fakta empiris." />

        <h4 className="font-bold text-center text-neutral-800 mb-6 bg-green-50 py-1.5 rounded-lg border border-green-100 z-10 w-fit mx-auto px-4 relative">Grafik Nilai</h4>
        <div className="flex-1 flex items-end justify-around gap-2 px-4 pt-10 pb-0 border-l-2 border-b-2 border-neutral-200 relative z-10">
          <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between pointer-events-none pb-4">
             {[100, 75, 50, 25, 0].map(v => (
               <div key={v} className="w-full border-t border-neutral-100 border-dashed relative">
                 <span className="absolute -top-2 -left-6 text-[9px] text-neutral-400">{v}</span>
               </div>
             ))}
          </div>
          {data.map((val, i) => (
            <div key={i} className="flex flex-col items-center justify-end gap-2 group w-full h-full relative z-10">
              <motion.div 
                initial={false}
                animate={{ height: `${Math.min(100, (val / 100) * 100)}%` }}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.8 }}
                className={`w-full max-w-[48px] rounded-t-md relative flex justify-center items-start shadow-sm border-t ${
                  i === 0 ? 'bg-indigo-400 border-indigo-300' :
                  i === 1 ? 'bg-emerald-400 border-emerald-300' :
                  'bg-amber-400 border-amber-300'
                }`}
              >
                <div className="absolute -top-8 text-xs font-bold bg-neutral-800 text-white px-2 py-0.5 rounded shadow-lg opacity-0 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
                  {val}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-transparent border-t-neutral-800"></div>
                </div>
              </motion.div>
              <div className="text-xs font-bold text-neutral-600 truncate w-full text-center mt-1">
                {['Sains', 'Tek', 'Seni'][i]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PptSimulation = () => {
  const [text, setText] = useState("Latar belakang penelitian ini\nBertujuan untuk membantu siswa belajar\nMenggunakan simulasi interaktif\nDapat diakses via web browser\nSemoga ini sangat bermanfaat");
  
  const lines = text.split('\n').filter(l => l.trim() !== '');
  const isLinesOk = lines.length <= 6;
  
  const lineDetails = lines.map(line => {
    const words = line.trim().split(/\s+/).filter(w => w !== '');
    return {
       text: line,
       wordCount: words.length,
       isWordsOk: words.length <= 6
    }
  });

  const isAllWordsOk = lineDetails.every(l => l.isWordsOk);

  return (
    <div className="flex flex-col md:flex-row gap-8 items-stretch bg-orange-50/50 p-6 rounded-2xl border border-orange-100 mt-12 w-full max-w-4xl mx-auto shadow-sm">
      <div className="flex-1 w-full flex flex-col">
        <h4 className="font-bold text-orange-900 text-xl flex items-center gap-2 mb-2">
          <span>📽️</span> Simulasi Aturan '6 x 6'
        </h4>
        <p className="text-sm text-orange-700 mb-4">Cek kualitas slide presentasimu di sini. (Maksimal 6 Baris, 6 Kata/Baris).</p>
        
        <div className="relative flex-1 flex flex-col min-h-[200px]">
          <textarea 
            className="w-full flex-1 p-4 text-sm border-2 border-orange-200 rounded-xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 outline-none resize-none shadow-inner bg-white leading-relaxed text-neutral-700 font-medium"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ketik beberapa baris presentasi di sini..."
          />
        </div>

        <div className="flex flex-wrap gap-3 mt-4 text-sm font-bold">
          <div className={`px-4 py-2 rounded-xl flex items-center justify-center gap-2 border ${isLinesOk ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
            <span>{isLinesOk ? '✔️' : '❌'}</span>
            <span>{lines.length} Baris {isLinesOk ? '(Aman)' : '(Lebih dari 6)'}</span>
          </div>
          <div className={`px-4 py-2 rounded-xl flex items-center justify-center gap-2 border ${isAllWordsOk ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
            <span>{isAllWordsOk ? '✔️' : '❌'}</span>
            <span>Kata per Baris {isAllWordsOk ? '(Aman)' : '(Terlalu Panjang)'}</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 shrink-0 bg-white shadow-xl shadow-neutral-300/30 border border-neutral-200 aspect-[16/10] sm:aspect-video rounded-xl p-5 flex flex-col relative mt-4 md:mt-0">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-100 to-transparent rounded-bl-full opacity-50" />
        </div>
        
        <Hotspot top="15%" left="80%" color="orange" title="Kredibilitas Akademis" description="Setiap KTI atau materi ajar hendaknya menempelkan identitas instansi (seperti logo dsb)." />
        <Hotspot top="60%" left="80%" color="orange" title="Metode Bullet Poin" description="Memudahkan penonton memindai informasi dengan cepat sambil fokus pada suara presenter." />

        <div className="flex items-center gap-3 mb-6 border-b-2 border-orange-100 pb-3 z-10 relative">
           <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-xl">✨</div>
           <h5 className="font-bold text-xl text-neutral-800">Judul Slide</h5>
        </div>
        
        <ul className="list-disc pl-6 space-y-3 z-10 flex-1 overflow-y-auto">
          {lineDetails.map((item, idx) => {
             const isTooManyLines = idx >= 6;
             return (
               <li 
                 key={idx} 
                 className={`text-sm sm:text-base transition-colors ${
                   isTooManyLines ? 'text-neutral-400 marker:text-neutral-300 line-through decoration-red-400 decoration-2' : 'text-neutral-700 marker:text-orange-500'
                 }`}
               >
                 <span className={item.isWordsOk ? '' : 'bg-red-100 text-red-900 px-1 rounded'}>
                   {item.text}
                 </span>
                 {!item.isWordsOk && (
                   <span className="inline-block mt-1 sm:mt-0 sm:ml-2 text-[10px] sm:text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full font-bold border border-red-100">
                     ({item.wordCount} kata)
                   </span>
                 )}
               </li>
             )
          })}
        </ul>
        
        <AnimatePresence>
          {(!isLinesOk || !isAllWordsOk) && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-bold text-red-700 bg-red-100 border border-red-200 px-4 py-2 rounded-full shadow-lg whitespace-nowrap flex items-center gap-2 z-20"
            >
              ⚠️ Audiens mungkin tidak sempat membaca selengkapnya
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const WordIllustration = () => (
  <div className="w-full max-w-[280px] h-48 bg-white rounded-xl shadow-lg border border-blue-100 p-4 relative overflow-hidden flex flex-col gap-3">
    <div className="w-1/2 h-4 bg-blue-100 rounded-full" />
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: "80%" }}
      transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      className="h-2 bg-neutral-200 rounded-full" 
    />
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{ duration: 1.5, delay: 0.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      className="h-2 bg-neutral-200 rounded-full" 
    />
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: "60%" }}
      transition={{ duration: 1.5, delay: 0.4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      className="h-2 bg-neutral-200 rounded-full" 
    />
    
    <div className="absolute left-2 top-2 bottom-2 w-1 border-l-2 border-dashed border-blue-300" />
    <div className="absolute right-2 top-2 bottom-2 w-1 border-r-2 border-dashed border-blue-300" />
    <div className="absolute top-2 left-2 right-2 h-1 border-t-2 border-dashed border-blue-300" />
    <div className="absolute bottom-2 left-2 right-2 h-1 border-b-2 border-dashed border-blue-300" />
    
    <motion.div 
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -right-4 -bottom-4 w-16 h-16 bg-blue-500 rounded-full opacity-20 blur-xl"
    />
  </div>
);

const ExcelIllustration = () => (
  <div className="w-full max-w-[280px] h-48 bg-white rounded-xl shadow-lg border border-green-100 p-3 relative overflow-hidden flex gap-2">
    <div className="w-1/3 flex flex-col gap-2">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-6 bg-neutral-100 rounded-md border border-neutral-200 w-full" />
      ))}
    </div>
    <div className="flex-1 flex flex-col gap-2">
      <div className="h-20 bg-green-50 rounded-lg border border-green-100 flex items-end justify-around px-2 pb-2">
        <motion.div initial={{ height: "10%" }} animate={{ height: "40%" }} transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }} className="w-4 bg-green-400 rounded-t-sm" />
        <motion.div initial={{ height: "20%" }} animate={{ height: "70%" }} transition={{ duration: 1, delay: 0.2, repeat: Infinity, repeatType: "reverse" }} className="w-4 bg-green-500 rounded-t-sm" />
        <motion.div initial={{ height: "30%" }} animate={{ height: "90%" }} transition={{ duration: 1, delay: 0.4, repeat: Infinity, repeatType: "reverse" }} className="w-4 bg-green-600 rounded-t-sm" />
      </div>
      <div className="flex-1 grid grid-cols-2 gap-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`rounded-md border border-neutral-200 ${i === 1 ? 'bg-green-100 border-green-200' : 'bg-neutral-50'}`} />
        ))}
      </div>
    </div>
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -left-4 -bottom-4 w-20 h-20 bg-green-500 rounded-full opacity-20 blur-xl"
    />
  </div>
);

const PptIllustration = () => (
  <div className="w-full max-w-[280px] h-48 bg-white rounded-xl shadow-lg border border-orange-100 p-3 relative overflow-hidden flex flex-col items-center justify-center">
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-[90%] h-[75%] bg-neutral-50 rounded-lg border-2 border-orange-200 p-3 flex flex-col gap-3 shadow-inner relative z-10"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-orange-200" />
        <div className="w-16 h-3 bg-neutral-200 rounded-full" />
      </div>
      <div className="w-full h-8 bg-neutral-200 rounded-md mt-2 flex items-center justify-center">
        <motion.div 
          animate={{ x: [-10, 10, -10] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-1/2 h-2 bg-orange-400 rounded-full"
        />
      </div>
      <div className="flex gap-2 w-full justify-center">
        <div className="w-2 h-2 rounded-full bg-orange-500" />
        <div className="w-2 h-2 rounded-full bg-neutral-300" />
        <div className="w-2 h-2 rounded-full bg-neutral-300" />
      </div>
    </motion.div>
    
    <div className="w-24 h-4 bg-neutral-200 rounded-b-lg bottom-2 absolute" />
    
    <motion.div 
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="absolute right-0 top-0 w-24 h-24 bg-orange-500 rounded-full opacity-20 blur-xl"
    />
  </div>
);

const CHAPTERS = [
  {
    id: 'word',
    title: 'Microsoft Word',
    subtitle: 'Aplikasi Pengolah Kata',
    icon: FileText,
    color: 'bg-blue-600',
    lightColor: 'bg-blue-100',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-200',
    topics: [
      {
        title: 'Standar Margin "3-4-3-3"',
        icon: Minimize2,
        content: 'Margin adalah batas jarak antara tepi kertas dan teks. Margin ini diatur sedemikian rupa agar teks tidak tertutup saat dokumen dicetak dan dijilid pada sisi kiri.',
        details: [
          'Top (Atas): 3 cm',
          'Left (Kiri): 4 cm (Diberikan jarak lebih lebar untuk keperluan penjilidan)',
          'Bottom (Bawah): 3 cm',
          'Right (Kanan): 3 cm'
        ],
        tip: 'Langkah pengaturan: Pilih menu Layout → Margins → Custom Margins.',
        contohKasus: 'Bayangkan Anda mencetak Bab 1 KTI Anda dan dijilid lakban di sisi kiri. Jika menggunakan margin kiri standar 2cm, awal kata tiap baris akan ikut terjilid dan sulit dibaca. Margin 4cm menyelamatkan laporan Anda!'
      },
      {
        title: 'Standar Huruf & Spasi',
        icon: Type,
        content: 'Format penulisan Karya Tulis Ilmiah (KTI) harus mengutamakan kenyamanan membaca dan terlihat formal.',
        details: [
          'Jenis Huruf (Font): Gunakan huruf standar Times New Roman dengan ukuran 12 agar jelas dan resmi.',
          'Jarak Baris (Line Spacing): Gunakan spasi 1.5 baris supaya susunan kalimat tidak dipandang terlalu padat.'
        ],
        contohKasus: 'Saat penguji KTI atau dosen membaca naskah 50 halaman penuh, font "serif" (memiliki lekuk/kaki) seperti Times New Roman dengan spasi 1.5 efektif mencegah kelelahan mata, membimbing retina membaca dari baris ke baris.'
      },
      {
        title: 'Pembuatan Daftar Isi Otomatis',
        icon: List,
        content: 'Sebaiknya hindari membuat daftar isi dengan mengetik titik-titik secara manual, karena akan merepotkan jika ada perubahan isi halaman. Gunakan fitur pemformatan otomatis pada Word.',
        details: [
          'Gunakan format "Heading 1" untuk Judul Bab dan "Heading 2" untuk Sub-bab melalui menu Home → Styles.',
          'Selanjutnya, buka menu References → Table of Contents. Daftar isi Anda akan tersusun secara rapi dan otomatis.'
        ],
        contohKasus: 'H-1 sebelum pengumpulan KTI, pembimbing meminta tambahan 3 paragraf baru. Jika tidak pakai fitur otomatis, seluruh halaman belakang Anda berantakan dan daftar isi harus diulang. Cukup klik "Update Table" untuk mengatasi mimpi buruk ini.'
      }
    ]
  },
  {
    id: 'excel',
    title: 'Microsoft Excel',
    subtitle: 'Aplikasi Pengolah Angka',
    icon: TableProperties,
    color: 'bg-green-600',
    lightColor: 'bg-green-100',
    textColor: 'text-green-600',
    borderColor: 'border-green-200',
    topics: [
      {
        title: 'Pentingnya Format Tabel',
        icon: AlignLeft,
        content: 'Memaparkan data berupa angka dalam bentuk paragraf teks dapat membingungkan pembaca. Tabel berfungsi menyusun data secara terstruktur dan sistematis.',
        details: [
          'Tabel mengatur data ke dalam baris dan kolom. Keteraturan ini memudahkan proses pengolahan rumus dan visualisasi grafik.'
        ],
        contohKasus: 'Daripada menuliskan paragraf "Dari 50 sampel yang diamati, 12 orang setuju hal A dan 8 orang sangat setuju...", lebih informatif bila dibuat Tabel Tabulasi Frekuensi, yang nantinya sangat mudah dikerjakan dengan rumus =COUNTIF().'
      },
      {
        title: 'Memilih Jenis Grafik (Chart)',
        icon: PieChart,
        content: 'Pemilihan grafik yang tepat bergantung pada tujuan visualisasi data yang Anda miliki:',
        details: [
          'Pie Chart (Diagram Lingkaran): Sangat tepat digunakan untuk menunjukkan persentase atau porsi bagian dari keseluruhan data.',
          'Column/Bar Chart (Diagram Batang): Lebih sesuai digunakan untuk membandingkan jumlah antar kategori atau melihat tren peringkat.'
        ],
        contohKasus: 'Di KTI, Anda mengukur sebaran asal daerah responden kuesioner Anda. Visualisasi "Diagram Lingkaran" akan seketika menyoroti demografi mana yang paling mendominasi porsi kue.'
      },
      {
        title: 'Elemen Data Labels & Judul Grafik',
        icon: BarChart3,
        content: 'Sebuah grafik dianggap baik apabila dapat mengkomunikasikan data tanpa perlu penjelasan tekstual yang panjang.',
        details: [
          'Chart Title (Judul Grafik): Elemen wajib untuk menginformasikan konteks bahasan dari grafik tersebut.',
          'Data Labels: Menampilkan angka konkrit langsung di atas elemen grafik, sehingga audiens tidak perlu menerka dan memperkirakan nilainya.'
        ],
        contohKasus: 'Saat Anda sidang KTI, guru penguji mungkin duduk 5 meter dari layar proyektor. Jika grafik Anda mencantumkan "Data Labels" (misalnya langsung tertulis "85%" di atas batangnya), mereka tidak perlu mengawang memproyeksikan batang ke sumbu Y.'
      },
      {
        title: 'Penggunaan Rumus Dasar',
        icon: Calculator,
        content: 'Maksimalkan penggunaan rumus dasar Excel untuk mengautomasi proses perhitungan matematis yang repetitif:',
        details: [
          'SUM: Digunakan untuk menjumlahkan seluruh angka pada rentang sel yang dipilih (Contoh: =SUM(A1:A10))',
          'AVERAGE: Digunakan untuk mendapatkan hasil nilai rata-rata dari rentang bilangan tersebut.'
        ],
        contohKasus: 'Langkah hitung manual kalkulator memiliki tingkat kesalahan manusia (Human Error) tinggi. Bayangkan menghitung 120 survei siswa manual! Rumus Excel =AVERAGE mempercepat sekaligus memberikan validitas hitungan sempurna pada laporan akhir Anda.'
      }
    ]
  },
  {
    id: 'ppt',
    title: 'Microsoft PowerPoint',
    subtitle: 'Media Presentasi Menarik',
    icon: Presentation,
    color: 'bg-orange-500',
    lightColor: 'bg-orange-100',
    textColor: 'text-orange-500',
    borderColor: 'border-orange-200',
    topics: [
      {
        title: 'Aturan 6 x 6 untuk Presentasi',
        icon: LayoutTemplate,
        content: 'PowerPoint dirancang khusus untuk mendukung presentasi lisan, sehingga fungsinya bukan sebagai salinan teks panjang yang diproyeksikan.',
        details: [
          'Batasi isi slide menjadi poin-poin singkat, maksimal 6 baris poin (bullet points) dalam satu slide presentasi.',
          'Susun kalimat sesingkat mungkin, usahakan tidak melebihi 6 kata per baris agar nyaman dibaca.',
          'Intisarikan bacaan panjang dari dokumen materi menjadi gagasan utama yang padat.'
        ],
        contohKasus: 'Tahukah Anda mengapa presentasi membosankan? Karena presenter "membaca" bukan "menjelaskan", dan audiens ikut membaca slide panjang itu. Aturan "6x6" memaksa Anda merangkum poin pembicaraan (mis. "Meningkatkan Daya Saing", bukan paragraf panjang).'
      },
      {
        title: 'Menautkan Grafik ke Slide',
        icon: Link,
        content: 'Penyisipan grafik interaktif jauh lebih direkomendasikan daripada menyalin bentuk gambarnya (screenshot) saja.',
        details: [
          'Metode Efektif: Salin (Copy) tabel/grafik dari dokumen Excel Anda, kemudian tempelkan (Paste) di PowerPoint dengan memilih opsi "Keep Source Formatting & Link Data".',
          'Melalui metode tertaut (link) ini, grafik di slide presentasi akan diperbarui secara real-time apabila Anda memperbarui datanya di Excel.'
        ],
        tip: 'Pastikan kombinasi warna pada grafik memberikan kontras yang baik dengan warna latar (background) slide.',
        contohKasus: 'Banyak siswa kehilangan nilai presentasi KTI ketika ada data kuesioner yang harus direvisi H-1 sidang. Jika disisipkan sebagai "Link Data", PPT otomatis menyesuaikan tinggi grafiknya tanpa harus mendesain ulang gambarnya dari Excel!'
      },
      {
        title: 'Informasi Slide Sampul',
        icon: ImageIcon,
        content: 'Halaman paling awal bertindak sebagai perwakilan visual dan identitas tim. Minimal slide ini memuat informasi berikut:',
        details: [
          'Judul KTI / Topik: Tuliskan menggunakan huruf berukuran cukup besar dan mudah terbaca.',
          'Identitas Kelompok Penyusun: Sertakan informasi ringkas mengenai anggota tim kelompok.',
          'Logo Instansi: Menambahkan nuansa profesional dan identitas akademik pada presentasi.'
        ],
        contohKasus: 'Slide pertama Anda disorot proyektor bahkan 5 menit sebelum Anda berkata "Selamat pagi." Pastikan slide "Bumper" / sampul tersebut kokoh mencantumkan Logo Sekolah, Tahun Ajaran, dan Dosen Pembimbing untuk membangun respek sejak menit ke-nol.'
      }
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState(CHAPTERS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  const activeChapter = CHAPTERS.find(c => c.id === activeTab);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    const q = query.toLowerCase();
    const results: any[] = [];
    
    CHAPTERS.forEach(chapter => {
      if (chapter.title.toLowerCase().includes(q) || chapter.subtitle.toLowerCase().includes(q)) {
        results.push({
          id: `chapter-${chapter.id}`,
          type: 'chapter',
          chapterId: chapter.id,
          title: chapter.title,
          subtitle: chapter.subtitle,
          icon: chapter.icon,
          colorClass: chapter.textColor,
          bgClass: chapter.lightColor
        });
      }

      chapter.topics.forEach((topic, idx) => {
        if (
          topic.title.toLowerCase().includes(q) || 
          topic.content.toLowerCase().includes(q) ||
          topic.details?.some(d => d.toLowerCase().includes(q)) ||
          topic.tip?.toLowerCase().includes(q)
        ) {
          results.push({
            id: `topic-${chapter.id}-${idx}`,
            type: 'topic',
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            title: topic.title,
            content: topic.content,
            icon: topic.icon,
            colorClass: chapter.textColor,
            bgClass: chapter.lightColor
          });
        }
      });
    });
    
    setSearchResults(results);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleSelectResult = (chapterId: string) => {
    setActiveTab(chapterId);
    clearSearch();
    // Scroll to content if needed, but since activeTab switches immediately, it's fine.
    window.scrollTo({ top: document.getElementById('content-area')?.offsetTop || 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-800">
      {/* Hero Section */}
      <header className="relative bg-white pt-16 pb-24 lg:pt-24 lg:pb-32 border-b border-neutral-200">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-100/50 blur-3xl" />
          <div className="absolute top-32 -left-24 w-72 h-72 rounded-full bg-emerald-100/50 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-orange-100/50 blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-medium text-sm mb-6 shadow-sm">
              <BookOpen className="w-4 h-4" />
              <span>Modul Literasi Digital Terpadu</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 mb-6 focus:outline-none">
              MODUL BACA INFORMATIKA <span className="inline-block origin-bottom-right hover:rotate-12 transition-transform duration-300">🚀</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed mb-10">
              Panduan Penyusunan Karya Tulis Ilmiah (KTI) menggunakan perangkat lunak produktivitas. Temukan berbagai solusi praktis yang ditujukan bagi Kelompok Ahli di sini!
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto z-50 text-left">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-neutral-400 group-focus-within:text-indigo-500 transition-colors" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-11 pr-10 py-4 bg-white border-2 border-neutral-100 rounded-2xl shadow-lg focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-neutral-900 placeholder:text-neutral-400 font-medium"
                  placeholder="Cari kata kunci materi... (Contoh: margin, daftar isi, diagram)"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-neutral-600 focus:outline-none"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Search Results Dropdown */}
              <AnimatePresence>
                {searchQuery.trim() !== '' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute mt-2 w-full bg-white rounded-2xl shadow-xl shadow-neutral-900/5 border border-neutral-100 overflow-hidden z-50 max-h-[400px] overflow-y-auto"
                  >
                    {searchResults.length > 0 ? (
                      <div className="py-2">
                        {searchResults.map((result) => {
                          const Icon = result.icon;
                          return (
                            <button
                              key={result.id}
                              onClick={() => handleSelectResult(result.chapterId)}
                              className="w-full flex items-start gap-4 p-4 text-left hover:bg-neutral-50 transition-colors border-b border-neutral-50 last:border-0"
                            >
                              <div className={`p-2 rounded-lg shrink-0 ${result.bgClass} ${result.colorClass}`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="font-bold text-neutral-900 mb-1">{result.title}</div>
                                {result.type === 'topic' ? (
                                  <div className="text-sm text-neutral-600 line-clamp-2">
                                    <span className={`font-medium ${result.colorClass} mr-1`}>{result.chapterTitle} •</span> 
                                    {result.content}
                                  </div>
                                ) : (
                                  <div className="text-sm text-neutral-500">{result.subtitle}</div>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-8 text-center text-neutral-500">
                        <p>Tidak ada hasil yang ditemukan untuk <span className="font-semibold text-neutral-900">"{searchQuery}"</span></p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </header>

      <main id="content-area" className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16 -mt-8 relative z-20">
        {/* Navigation / Tabs */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {CHAPTERS.map((chapter) => {
            const Icon = chapter.icon;
            const isActive = activeTab === chapter.id;
            
            return (
              <motion.button
                key={chapter.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(chapter.id)}
                className={`flex items-start gap-4 p-6 rounded-2xl text-left transition-all duration-300 border-2 ${
                  isActive 
                    ? `bg-white shadow-xl ${chapter.borderColor} ring-4 ${chapter.textColor.replace('text', 'ring').replace('-', '-')}/10` 
                    : 'bg-white/80 shadow-sm border-transparent hover:border-neutral-200 hover:shadow-md'
                }`}
              >
                <div className={`p-4 rounded-xl ${isActive ? chapter.color + ' text-white' : chapter.lightColor + ' ' + chapter.textColor}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="font-bold text-lg md:text-xl text-neutral-900 leading-tight mb-1">{chapter.title}</h2>
                  <p className={`text-sm font-medium ${isActive ? chapter.textColor : 'text-neutral-500'}`}>
                    {chapter.subtitle}
                  </p>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-3xl shadow-xl shadow-neutral-200/50 border border-neutral-100 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeChapter && (
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="p-8 md:p-12"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-neutral-100">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className={`p-5 rounded-2xl ${activeChapter.lightColor} text-white self-start sm:self-auto`}>
                      <activeChapter.icon className={`w-12 h-12 ${activeChapter.textColor}`} />
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-2">
                        {activeChapter.title}
                      </h2>
                      <p className={`text-xl font-medium ${activeChapter.textColor}`}>
                        {activeChapter.subtitle}
                      </p>
                    </div>
                  </div>
                  
                  <div className="shrink-0 flex justify-center mt-6 md:mt-0 w-full md:w-auto">
                    {activeChapter.id === 'word' && <WordIllustration />}
                    {activeChapter.id === 'excel' && <ExcelIllustration />}
                    {activeChapter.id === 'ppt' && <PptIllustration />}
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {activeChapter.topics.map((topic, index) => (
                    <TopicCard key={index} topic={topic} activeChapter={activeChapter} index={index} />
                  ))}
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {activeChapter.id === 'word' && <WordSimulation />}
                  {activeChapter.id === 'excel' && <ExcelSimulation />}
                  {activeChapter.id === 'ppt' && <PptSimulation />}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20 bg-[url('https://transparenttextures.com/patterns/cubes.png')] bg-repeat" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">💡 Pesan Literasi Digital</h3>
            <p className="text-lg md:text-xl font-medium text-indigo-50 leading-relaxed italic">
              "Keterampilan teknologi yang ditekankan bukan semata tentang kecepatan mengetik Anda, melainkan sebesar apa kecerdasan Anda dalam mengintegrasikan berbagai alat bantu yang tersedia."
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
