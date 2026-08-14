import { useMemo, useState } from 'react'
import {
  Atom, BookOpen, Bot, BrainCircuit, Check, ChevronDown, Clipboard, Code2, FlaskConical,
  Gamepad2, Globe2, GraduationCap, HelpCircle, History, Languages, LayoutGrid, Map, Menu,
  Microscope, MousePointer2, Orbit, Play, RefreshCw, Search, Settings2, Sigma, Sparkles,
  Target, Trophy, UserRound, X, Zap
} from 'lucide-react'

type Mode = 'classic' | 'wow'
type SubjectKey = 'language' | 'russian' | 'math' | 'physics' | 'chemistry' | 'biology' | 'history' | 'geography' | 'social' | 'other'

type Mechanic = {
  name: string
  desc: string
  focus: string
  age: string
  subjects?: SubjectKey[]
}

type SubjectConfig = {
  key: SubjectKey
  label: string
  icon: typeof Languages
  accent: string
  fields: string[]
}

const subjects: SubjectConfig[] = [
  { key:'language', label:'Иностранный язык', icon:Languages, accent:'#315CF6', fields:['Язык','Возраст','Уровень','Учебный фокус'] },
  { key:'russian', label:'Русский язык', icon:BookOpen, accent:'#FF6B57', fields:['Класс','Раздел','Учебный фокус'] },
  { key:'math', label:'Математика', icon:Sigma, accent:'#315CF6', fields:['Класс','Навык','Сложность','Тип мышления'] },
  { key:'physics', label:'Физика', icon:Atom, accent:'#202026', fields:['Класс','Раздел','Сложность','Тип мышления'] },
  { key:'chemistry', label:'Химия', icon:FlaskConical, accent:'#FF6B57', fields:['Класс','Навык','Сложность','Тип мышления'] },
  { key:'biology', label:'Биология', icon:Microscope, accent:'#B5DE77', fields:['Класс','Раздел','Учебный фокус'] },
  { key:'history', label:'История', icon:History, accent:'#FFD84D', fields:['Класс','Период','Учебный фокус'] },
  { key:'geography', label:'География', icon:Map, accent:'#315CF6', fields:['Класс','Раздел','Учебный фокус'] },
  { key:'social', label:'Обществознание', icon:UserRound, accent:'#FF6B57', fields:['Класс','Раздел','Учебный фокус'] },
  { key:'other', label:'Другой предмет', icon:GraduationCap, accent:'#202026', fields:['Класс / возраст','Учебный фокус','Сложность'] },
]

const classicNames = [
  ['Морской бой','Открывайте клетки и отвечайте, чтобы атаковать поле.','recall + practice'],
  ['Крестики-нолики','Ход засчитывается только после содержательного ответа.','quick practice'],
  ['Слово-судоку','Заполняйте сетку терминами, формами или категориями.','classification'],
  ['Пары памяти','Находите смысловые пары, определения или соответствия.','matching'],
  ['Лестница знаний','Каждый верный ответ поднимает игрока на следующую ступень.','progressive practice'],
  ['Бинго','Закрывайте клетки после выполнения учебного условия.','recognition'],
  ['Викторина','Раунды с объяснением ответа, а не только выбором варианта.','mixed'],
  ['Пазл фраз','Соберите корректную фразу, формулу, цепочку или тезис.','reconstruction'],
  ['Змейка знаний','Собирайте правильные элементы и избегайте ловушек.','speed recall'],
  ['Рулетка','Случайный сектор задаёт тип следующего задания.','mixed'],
  ['Лабиринт','Правильные решения открывают безопасный маршрут.','reasoning'],
  ['Домино','Соединяйте карточки по смыслу, правилу или результату.','matching'],
  ['Колесо заданий','Крутите колесо с типами заданий и уровнями сложности.','mixed'],
  ['Квест по станциям','Проходите последовательность мини-задач с общей целью.','problem solving'],
  ['Аукцион','Ставьте игровые баллы только на ответы, в которых уверены.','confidence'],
  ['Цепочка','Каждый новый элемент логично продолжает предыдущий.','sequencing'],
  ['Детектив','Собирайте улики и отбрасывайте неверные объяснения.','critical thinking'],
  ['Скоростной набор','Работа на автоматизацию терминов, форм или слов.','fluency'],
  ['Сортировка','Распределяйте объекты по категориям и объясняйте выбор.','classification'],
  ['Словесный покер','Собирайте сильные комбинации из понятий или конструкций.','application'],
  ['Расшифровка кода','Верные ответы открывают символы секретного кода.','recall'],
  ['Конструктор','Собирайте целое из правильных частей.','construction'],
  ['Учебный бой','Два игрока соревнуются в точности и объяснении ответа.','challenge'],
  ['Кроссворд','Термины и определения становятся игровым полем.','vocabulary'],
  ['Верю — не верю','Определите корректность утверждений и найдите подвох.','critical thinking'],
  ['Лаборатория ошибок','Ищите ошибку в решении, формулировке или выводе.','error analysis'],
  ['Хронологическая гонка','Расставляйте события, шаги или процессы по порядку.','sequencing'],
  ['Карта маршрута','Продвигайтесь по карте через цепочку содержательных решений.','application'],
  ['Башня решений','Каждый точный ответ добавляет устойчивый этаж.','practice'],
  ['Спаси экспедицию','Принимайте решения в учебном сценарии с последствиями.','problem solving'],
  ['Угадай правило','Выведите закономерность по набору примеров.','induction'],
  ['Найди лишнее','Определите элемент, который не подходит, и объясните почему.','classification'],
  ['Три подсказки','Угадайте понятие по постепенно открывающимся подсказкам.','retrieval'],
  ['Эстафета','Короткие раунды с передачей хода после верного ответа.','fluency'],
  ['Собери коллекцию','Верные ответы открывают предметы тематической коллекции.','motivation'],
  ['Мини-escape room','Серия взаимосвязанных задач ведёт к финальному коду.','problem solving'],
  ['Суд экспертов','Оцените несколько решений и защитите лучший вариант.','evaluation'],
  ['Диагностический радар','Короткие задания выявляют сильные и слабые зоны.','diagnostics'],
  ['Капсула повторения','Смешанная подборка заданий на интервальное повторение.','review'],
  ['Босс-раунд','Финальная комплексная задача собирает навыки темы вместе.','transfer'],
]

const wowNames = [
  ['Ловец ответов','Ловите правильные элементы жестом руки.','reaction'],
  ['Воздушные гонки','Управляйте движением через правильные ответы.','speed'],
  ['Перетаскивание ладонью','Перемещайте ответы между зонами без мыши.','sorting'],
  ['Свайп-охота','Смахивайте неподходящие варианты и сохраняйте верные.','classification'],
  ['Танец ответа','Простой жест выбирает один из вариантов.','recognition'],
  ['Жестовый лабиринт','Управляйте маршрутом и решайте задачи на развилках.','reasoning'],
  ['Ловля объектов','Поймайте только объекты с правильным ответом.','recognition'],
  ['Космический полёт','Двигайте корабль и проходите учебные ворота.','application'],
  ['Сортировка в воздухе','Разведите карточки по категориям жестом.','classification'],
  ['Дорожная гонка','Меняйте полосу, выбирая правильный ответ.','speed'],
  ['Магический портал','Открывайте портал серией верных решений.','progressive'],
  ['Рыбная ловля','Выбирайте крючком только корректные элементы.','recognition'],
  ['Сад знаний','Сажайте и выращивайте объекты за верные ответы.','review'],
  ['Баскетбол фраз','Бросок засчитывается после корректного ответа.','production'],
  ['Виртуальная полка','Расставляйте карточки по местам движением руки.','sorting'],
  ['Реактивный ранец','Наклон и жест помогают пройти полосу вопросов.','reaction'],
  ['Воздушная карта','Перемещайтесь между точками и решайте локальные задачи.','application'],
  ['Танцующий робот','Последовательность жестов кодирует ответы.','sequencing'],
  ['Метеоритный щит','Отбивайте только метеориты с неверными утверждениями.','error spotting'],
  ['Замок знаний','Жестами собирайте комбинацию ключей к замку.','mixed'],
  ['Поймай формулу','Ловите недостающие элементы выражения.','construction'],
  ['AR-сортировщик','Перемещайте виртуальные карточки в правильные зоны.','sorting'],
  ['Радар терминов','Наводите курсор-жест на нужное понятие.','retrieval'],
  ['Жестовый светофор','Показывайте решение жестом: да / нет / не уверен.','diagnostics'],
  ['Орбитальный пазл','Собирайте систему из движущихся элементов.','construction'],
  ['Воздушное домино','Соединяйте пары жестом в пространстве.','matching'],
  ['Небесная лестница','Поднимайтесь выше за серию точных ответов.','progressive'],
  ['Портал эпох','Открывайте исторические или логические порталы по порядку.','sequencing'],
  ['Формула в движении','Собирайте выражение из плавающих элементов.','application'],
  ['Кинетический квиз','Выбирайте ответ направлением движения.','mixed'],
  ['Реакционный тир','Цельтесь только в корректные варианты.','accuracy'],
  ['Жестовый пазл','Поворачивайте и соединяйте части ответа.','reasoning'],
  ['Воздушный архив','Раскладывайте факты по тематическим папкам.','classification'],
  ['Космический детектив','Собирайте улики на орбитальных станциях.','critical thinking'],
  ['Магнитные пары','Сводите связанные понятия движением ладони.','matching'],
  ['Энергетический щит','Активируйте защиту только при обоснованном ответе.','reasoning'],
  ['Голографический конструктор','Собирайте модель процесса из частей.','construction'],
  ['Жестовый босс','Финальная комплексная задача с несколькими жестовыми действиями.','transfer'],
  ['Воздушная диагностика','Быстрые жестовые ответы формируют карту пробелов.','diagnostics'],
  ['WOW-квест','Свяжите несколько жестовых мини-механик в один сценарий.','mixed'],
]

const allSubjectKeys = subjects.map(s=>s.key)
const classicMechanics: Mechanic[] = classicNames.map((m, i)=>({name:m[0], desc:m[1], focus:m[2], age:i%3===0?'8+':i%3===1?'10+':'12+', subjects: i<6?allSubjectKeys: undefined}))
const wowMechanics: Mechanic[] = wowNames.map((m, i)=>({name:m[0], desc:m[1], focus:m[2], age:i%3===0?'8+':i%3===1?'10+':'12+', subjects: undefined}))

const thinkingOptions = ['узнавать','сопоставлять','классифицировать','восстанавливать','применять правило','находить ошибку','объяснять выбор','строить последовательность','решать проблему']
const purposes = ['Игра на урок','Разминка 5–10 минут','Отработка','Повторение','Диагностика','Контроль','Домашнее задание','Квест','Командная игра']
const navItems: Array<[typeof Clipboard, string]> = [[Clipboard,'Мои промпты'],[LayoutGrid,'Библиотека механик'],[Code2,'Шаблоны']]

function Choice<T extends string>({ value, options, onChange }:{value:T,options:T[],onChange:(v:T)=>void}) {
  return <div className="flex flex-wrap gap-2">{options.map(o=><button key={o} type="button" onClick={()=>onChange(o)} className={`focus-ring tap rounded-xl border-2 px-3 py-2 text-sm font-semibold ${value===o?'border-graphite bg-graphite text-white':'border-black/10 bg-white hover:border-black/25'}`}>{o}</button>)}</div>
}

function App(){
  const [subject, setSubject] = useState<SubjectKey>('language')
  const [language, setLanguage] = useState('English')
  const [audience, setAudience] = useState('Подростки')
  const [level, setLevel] = useState('A2')
  const [grade, setGrade] = useState('6 класс')
  const [topic, setTopic] = useState('Travel & city life')
  const [focus, setFocus] = useState('лексика + говорение')
  const [difficulty, setDifficulty] = useState('стандартный')
  const [thinking, setThinking] = useState('объяснять выбор')
  const [purpose, setPurpose] = useState('Отработка')
  const [duration, setDuration] = useState('20 мин')
  const [mode, setMode] = useState<Mode>('classic')
  const [selectedName, setSelectedName] = useState('Морской бой')
  const [showAll, setShowAll] = useState(false)
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(false)
  const [copied, setCopied] = useState(false)
  const [promptDraft, setPromptDraft] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const selectedSubject = subjects.find(s=>s.key===subject)!
  const mechanics = mode==='classic'?classicMechanics:wowMechanics
  const filtered = mechanics.filter(m => (!m.subjects || m.subjects.includes(subject)) && `${m.name} ${m.desc} ${m.focus}`.toLowerCase().includes(query.toLowerCase()))
  const visibleMechanics = showAll ? filtered : filtered.slice(0, 9)
  const selected = mechanics.find(m=>m.name===selectedName) || mechanics[0]

  const contextSummary = subject==='language'
    ? `${language} · ${audience} · ${level}`
    : `${selectedSubject.label} · ${grade}`

  const generatedPrompt = useMemo(()=>{
    const wow = mode==='wow' ? `\n## Дополнительно для WOW-механики\n- Запроси разрешение на камеру только после отдельного явного действия пользователя.\n- Используй жесты руки только для выбора, перетаскивания или ловли ответа.\n- Не записывай, не сохраняй и не отправляй видео.\n- Обязательно сделай режим без камеры, где мышь или касание повторяют игровой жест.\n- Если камера недоступна, игра должна оставаться полностью рабочей.` : ''
    const subjectDetails = subject==='language'
      ? `- Изучаемый язык: ${language}\n- Аудитория: ${audience}\n- Уровень: ${level}\n- Учебный фокус: ${focus}`
      : `- Предмет: ${selectedSubject.label}\n- Класс / возраст: ${grade}\n- Учебный фокус: ${focus}\n- Сложность: ${difficulty}`
    return `Ты — опытный разработчик интерактивных образовательных веб-игр и методист по предмету «${selectedSubject.label}». Создай готовую адаптивную веб-игру «${selected.name}».\n\n## Контекст урока\n${subjectDetails}\n- Тема: ${topic}\n- Цель использования: ${purpose}\n- Плановая длительность: ${duration}\n- Основная когнитивная операция: ${thinking}\n- Фокус механики: ${selected.focus}\n\n## Методическое требование\nИгра должна проверять не угадывание интерфейса, а содержательный учебный навык. Не делай первый вариант ответа систематически правильным. Распределяй верные ответы равномерно. Избегай подсказок по длине вариантов, очевидных дистракторов и заданий, где ответ определяется без знания темы.\n\n## Игровая идея\nПреврати механику «${selected.name}» в образовательную игру. Каждый игровой ход должен требовать ответа на учебный вопрос или осмысленного действия. Механика должна усиливать учебную цель, а не отвлекать от неё.\n\n## Что необходимо реализовать\n- 8–10 содержательных заданий, соответствующих теме и уровню;\n- постепенное усложнение: распознавание → применение → объяснение / перенос;\n- корректные ответы и короткие доброжелательные объяснения ошибок;\n- прогресс, счёт, номер раунда и финальный экран;\n- крупные области нажатия, короткие инструкции и высокий контраст;\n- интерфейс на русском языке; учебный контент — в логике выбранного предмета;\n- отсутствие заглушек и lorem ipsum;\n- быстрый перезапуск и возможность заменить набор вопросов;\n- минимум одно задание на объяснение выбора или поиск ошибки;\n- адаптивность для мобильного и desktop.${wow}\n\n## Формат результата\nВерни единый автономный HTML-файл с CSS и JavaScript внутри. Не добавляй объяснений вне кода.`
  },[subject,language,audience,level,grade,topic,focus,difficulty,thinking,purpose,duration,mode,selected.name,selected.focus,selectedSubject.label])

  const openPrompt=()=>{ setPromptDraft(generatedPrompt); setCopied(false); setModal(true) }
  const chooseMechanic=(m:Mechanic)=>{ setSelectedName(m.name); setPromptDraft(''); setCopied(false); setModal(true) }
  const copyPrompt=async()=>{
    try { await navigator.clipboard.writeText(promptDraft || generatedPrompt) }
    catch {
      const ta=document.createElement('textarea'); ta.value=promptDraft || generatedPrompt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove()
    }
    setCopied(true); setTimeout(()=>setCopied(false),1600)
  }

  return <div className="min-h-screen bg-cream text-graphite">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[236px] border-r border-black/10 bg-paper px-4 py-5 lg:flex lg:flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="relative h-11 w-11 rounded-xl bg-cobalt shadow-card"><div className="absolute left-2 top-2 h-6 w-6 -rotate-6 rounded-md border-2 border-white/80"></div><Play className="absolute bottom-1.5 right-1.5 h-5 w-5 fill-white text-white"/></div>
        <div><div className="display-font text-xl font-black">TeachPlay</div><div className="text-[10px] font-black tracking-[.18em] text-black/45">EXPERT STUDIO</div></div>
      </div>
      <nav className="space-y-2 text-sm font-bold">
        <a href="#builder" className="flex items-center gap-3 rounded-xl bg-cobalt px-3 py-3 text-white"><Sparkles className="h-4 w-4"/>Собрать промпт</a>
        {navItems.map(([Icon,label])=><button key={String(label)} onClick={()=>alert('Раздел будет добавлен в следующей версии')} className="focus-ring flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-black/5"><Icon className="h-4 w-4"/>{String(label)}</button>)}
      </nav>
      <div className="mt-auto rounded-2xl border border-black/10 bg-white p-4">
        <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-sunshine"><BrainCircuit className="h-4 w-4"/></div>
        <div className="text-sm font-black">Методика внутри</div>
        <p className="mt-1 text-xs leading-5 text-black/55">Промпт учитывает предмет, цель и когнитивную операцию.</p>
      </div>
    </aside>

    <div className="lg:pl-[236px]">
      <header className="sticky top-0 z-20 border-b border-black/10 bg-cream/90 px-4 py-3 backdrop-blur md:px-8">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between">
          <div className="hidden text-sm font-semibold text-black/45 sm:block">Рабочая область <span className="mx-2">→</span> <span className="text-graphite">Новый промпт</span></div>
          <button onClick={()=>setMobileMenu(!mobileMenu)} className="focus-ring rounded-xl border border-black/10 bg-white p-2 lg:hidden"><Menu className="h-5 w-5"/></button>
          <div className="flex items-center gap-2"><button className="focus-ring rounded-full border border-black/10 bg-white p-2"><HelpCircle className="h-4 w-4"/></button><div className="flex h-9 w-9 items-center justify-center rounded-full bg-graphite text-xs font-black text-white">TP</div></div>
        </div>
        {mobileMenu && <div className="mt-3 rounded-xl border border-black/10 bg-white p-3 text-sm font-bold lg:hidden">TeachPlay · Expert Prompt Studio</div>}
      </header>

      <main id="builder" className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-9">
        <section className="relative overflow-hidden rounded-[28px] border border-black/10 bg-paper p-6 shadow-card md:p-10">
          <div className="absolute -right-14 -top-14 h-56 w-56 rounded-full border-[28px] border-cobalt/10"></div>
          <div className="absolute right-14 top-10 h-20 w-20 rotate-12 rounded-2xl bg-sunshine/80 neo-grid"></div>
          <div className="absolute bottom-5 right-1/3 hidden h-12 w-12 rounded-full border-8 border-coral/70 md:block"></div>
          <div className="relative max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cobalt/20 bg-cobalt/5 px-3 py-1.5 text-xs font-black tracking-[.16em] text-cobalt"><Orbit className="h-4 w-4"/>КОНСТРУКТОР ПРОМПТОВ</div>
            <h1 className="display-font max-w-3xl text-4xl font-black leading-[.98] sm:text-5xl md:text-6xl">Не ищите игру под тему. <span className="text-cobalt">Соберите её под свой урок.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-black/60 md:text-lg">Выберите предмет, цель и механику — TeachPlay подготовит подробное техническое задание для внешнего генератора сайта.</p>
            <div className="mt-6 flex flex-wrap gap-2">{[selectedSubject.label,topic,duration,purpose].map(x=><span key={x} className="rounded-lg border border-black/10 bg-white px-3 py-2 text-xs font-bold shadow-sm">{x}</span>)}</div>
          </div>
        </section>

        <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
          <div className="space-y-6">
            <section className="rounded-[26px] border border-black/10 bg-paper p-5 shadow-card md:p-7">
              <div className="mb-6 flex items-start gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cobalt text-lg font-black text-white">1</div><div><h2 className="display-font text-2xl font-black">Контекст урока</h2><p className="mt-1 text-sm text-black/50">Форма перестраивается под предмет — как у методиста, а не как у обычного генератора.</p></div></div>

              <div className="mb-6">
                <label className="mb-3 block text-xs font-black uppercase tracking-[.12em] text-black/45">Что вы преподаёте?</label>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{subjects.map(s=>{const Icon=s.icon; const active=subject===s.key; return <button key={s.key} onClick={()=>{setSubject(s.key); if(s.key!=='language' && topic==='Travel & city life') setTopic('Введите тему урока')}} className={`focus-ring lift flex items-center gap-3 rounded-2xl border-2 p-3 text-left ${active?'border-graphite bg-graphite text-white':'border-black/10 bg-white hover:border-black/25'}`}><span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{background:active?'rgba(255,255,255,.14)':`${s.accent}20`}}><Icon className="h-5 w-5" style={{color:active?'white':s.accent}}/></span><span className="text-sm font-black">{s.label}</span></button>})}</div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {subject==='language' ? <>
                  <label className="text-sm font-bold">Язык<select value={language} onChange={e=>setLanguage(e.target.value)} className="focus-ring mt-2 w-full rounded-xl border-2 border-black/10 bg-white p-3 font-semibold"><option>English</option><option>Deutsch</option><option>Español</option><option>Français</option><option>Italiano</option><option>中文</option><option>한국어</option><option>Другой</option></select></label>
                  <div><div className="mb-2 text-sm font-bold">Для кого</div><Choice value={audience} options={['Дети','Подростки','Взрослые']} onChange={setAudience}/></div>
                  <div><div className="mb-2 text-sm font-bold">Уровень</div><Choice value={level} options={['Pre-A1','A1','A2','B1','B2','C1']} onChange={setLevel}/></div>
                  <label className="text-sm font-bold">Фокус<input value={focus} onChange={e=>setFocus(e.target.value)} className="focus-ring mt-2 w-full rounded-xl border-2 border-black/10 bg-white p-3" placeholder="лексика, грамматика, чтение..."/></label>
                </> : <>
                  <label className="text-sm font-bold">Класс / возраст<select value={grade} onChange={e=>setGrade(e.target.value)} className="focus-ring mt-2 w-full rounded-xl border-2 border-black/10 bg-white p-3 font-semibold">{Array.from({length:11},(_,i)=><option key={i}>{i+1} класс</option>)}<option>Студенты</option><option>Взрослые</option></select></label>
                  <label className="text-sm font-bold">Учебный фокус<input value={focus} onChange={e=>setFocus(e.target.value)} className="focus-ring mt-2 w-full rounded-xl border-2 border-black/10 bg-white p-3" placeholder="вычисление, анализ источника..."/></label>
                  <div><div className="mb-2 text-sm font-bold">Сложность</div><Choice value={difficulty} options={['базовый','стандартный','повышенный']} onChange={setDifficulty}/></div>
                  <div><div className="mb-2 text-sm font-bold">Тип мышления</div><Choice value={thinking} options={['применять правило','объяснять выбор','решать проблему']} onChange={setThinking}/></div>
                </>}
                <label className="text-sm font-bold md:col-span-2">Тема, лексика, грамматика или раздел<div className="mt-2 flex gap-2"><input value={topic} onChange={e=>setTopic(e.target.value)} className="focus-ring min-w-0 flex-1 rounded-xl border-2 border-black/10 bg-white p-3"/><button onClick={()=>setTopic(subject==='language'?'Food habits & quantifiers':'Ошибки, которые ученики чаще всего делают в этой теме')} className="focus-ring tap rounded-xl bg-sunshine px-4 text-sm font-black">Пример</button></div></label>
              </div>

              <div className="mt-6 border-t border-black/10 pt-5"><div className="mb-3 text-sm font-black">Что должен делать ученик?</div><Choice value={thinking} options={thinkingOptions} onChange={setThinking}/></div>
              <div className="mt-5"><div className="mb-3 text-sm font-black">Для чего нужна игра?</div><Choice value={purpose} options={purposes} onChange={setPurpose}/></div>
              <div className="mt-5"><div className="mb-3 text-sm font-black">Длительность</div><Choice value={duration} options={['10 мин','20 мин','40 мин']} onChange={setDuration}/></div>
            </section>

            <section className="rounded-[26px] border border-black/10 bg-paper p-5 shadow-card md:p-7">
              <div className="mb-5 flex items-start gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coral text-lg font-black text-white">2</div><div><h2 className="display-font text-2xl font-black">Выберите тип промпта</h2><p className="mt-1 text-sm text-black/50">Механика определит требования к будущему сайту.</p></div></div>
              <div className="grid gap-3 md:grid-cols-2">
                <button onClick={()=>{setMode('classic');setSelectedName(classicMechanics[0].name)}} className={`focus-ring lift rounded-2xl border-2 p-5 text-left ${mode==='classic'?'border-cobalt bg-cobalt text-white':'border-black/10 bg-white'}`}><Gamepad2 className="mb-5 h-7 w-7"/><div className="text-lg font-black">Обычные механики</div><p className={`mt-2 text-sm leading-6 ${mode==='classic'?'text-white/75':'text-black/50'}`}>Морской бой, квесты, диагностические игры и ещё 37 форматов.</p><div className="mt-4 text-xs font-black">40 ШАБЛОНОВ</div></button>
                <button onClick={()=>{setMode('wow');setSelectedName(wowMechanics[0].name)}} className={`focus-ring lift rounded-2xl border-2 p-5 text-left ${mode==='wow'?'border-coral bg-coral text-white':'border-black/10 bg-white'}`}><Zap className="mb-5 h-7 w-7"/><div className="text-lg font-black">WOW-механики</div><p className={`mt-2 text-sm leading-6 ${mode==='wow'?'text-white/75':'text-black/50'}`}>Промпты для будущих сайтов с камерой, движением и жестами.</p><div className="mt-4 text-xs font-black">40 WOW-ШАБЛОНОВ</div></button>
              </div>
              {mode==='wow' && <div className="mt-4 flex gap-3 rounded-2xl bg-sunshine/60 p-4 text-sm font-semibold"><HelpCircle className="h-5 w-5 shrink-0"/><p>Промпт добавит требования к камере. Сам TeachPlay не запрашивает и не использует доступ к ней.</p></div>}
            </section>

            <section className="rounded-[26px] border border-black/10 bg-paper p-5 shadow-card md:p-7">
              <div className="mb-5 flex items-start gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-graphite text-lg font-black text-white">3</div><div className="min-w-0 flex-1"><h2 className="display-font text-2xl font-black">Выберите механику</h2><p className="mt-1 text-sm text-black/50">Подходящие форматы можно отфильтровать и сразу превратить в промпт.</p></div></div>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/35"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Поиск по механикам" className="focus-ring w-full rounded-xl border-2 border-black/10 bg-white py-3 pl-10 pr-3"/></div><button onClick={()=>setShowAll(!showAll)} className="focus-ring rounded-xl border-2 border-black/10 bg-white px-4 py-3 text-sm font-black">{showAll?'Свернуть':`Все ${filtered.length}`}</button></div>
              <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">{visibleMechanics.map((m,i)=><button key={m.name} onClick={()=>chooseMechanic(m)} className={`focus-ring lift group rounded-2xl border-2 p-4 text-left ${selectedName===m.name?'border-cobalt bg-cobalt/5':'border-black/10 bg-white hover:border-cobalt/40'}`}><div className="mb-4 flex items-start justify-between"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${mode==='wow'?'bg-coral/15 text-coral':'bg-cobalt/10 text-cobalt'}`}>{mode==='wow'?<Zap className="h-5 w-5"/>:<Gamepad2 className="h-5 w-5"/>}</span><span className="rounded-full bg-black/5 px-2 py-1 text-[10px] font-black">{m.age}</span></div><div className="font-black">{m.name}</div><p className="mt-2 min-h-[44px] text-xs leading-5 text-black/50">{m.desc}</p><div className="mt-3 inline-flex rounded-md bg-lime/35 px-2 py-1 text-[10px] font-black uppercase tracking-wide">{m.focus}</div></button>)}</div>
              {filtered.length===0 && <div className="rounded-2xl border border-dashed border-black/20 p-8 text-center text-sm text-black/50">Ничего не найдено. Попробуйте другой запрос.</div>}
            </section>
          </div>

          <aside className="xl:sticky xl:top-24 xl:self-start">
            <div className="overflow-hidden rounded-[28px] bg-cobalt p-6 text-white shadow-float">
              <div className="text-[10px] font-black tracking-[.18em] text-white/60">ПРЕДПРОСМОТР</div>
              <div className="mt-5 flex items-center justify-between gap-4"><div><h3 className="display-font text-3xl font-black leading-none">{selected.name}</h3><p className="mt-2 text-sm text-white/70">{contextSummary}</p></div><div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">{mode==='wow'?<Zap/>:<Gamepad2/>}</div></div>
              <div className="mt-6 rounded-2xl bg-white/10 p-4"><div className="mb-3 text-xs font-black tracking-wide text-white/65">В ПРОМПТ ВОЙДУТ</div>{['Контекст урока','Выбранная механика','Требования к внешнему сайту','Готовые учебные задания'].map((x,i)=><div key={x} className="flex items-center gap-3 border-t border-white/10 py-3 first:border-0"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-black text-cobalt">{i+1}</span><span className="text-sm font-semibold">{x}</span></div>)}</div>
              <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold">1 подробный промпт</span><span className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold">можно редактировать</span></div>
              <button onClick={openPrompt} className="focus-ring tap mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-4 font-black text-cobalt shadow-lg"><Sparkles className="h-4 w-4"/>Собрать промпт</button>
              <p className="mt-3 text-center text-[11px] leading-4 text-white/60">Генерация не запускается здесь: вы сами вставите промпт во внешний сервис.</p>
            </div>
            <div className="mt-4 rounded-[24px] border border-black/10 bg-paper p-5 shadow-card"><div className="text-sm font-black">Что вы получите</div><div className="mt-4 grid grid-cols-3 gap-2 text-center">{[['1','промпт'],['4+','блока'],['80','механик']].map(([n,l])=><div key={l} className="rounded-xl bg-black/[.035] p-3"><div className="text-xl font-black">{n}</div><div className="mt-1 text-[10px] font-bold text-black/45">{l}</div></div>)}</div><div className="mt-4 rounded-2xl bg-sunshine/40 p-4"><div className="flex items-center gap-2 text-xs font-black"><Target className="h-4 w-4"/>Совет от TeachPlay</div><p className="mt-2 text-xs leading-5 text-black/60">Чем конкретнее тема и действие ученика, тем точнее получится промпт для внешнего генератора.</p></div></div>
          </aside>
        </div>

        <section className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[26px] bg-graphite p-6 text-white md:flex-row md:items-center md:p-8"><div><div className="display-font text-2xl font-black">Промпт остаётся под вашим контролем</div><p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">Отредактируйте формулировки и вставьте готовый текст в любой удобный внешний генератор.</p></div><button onClick={openPrompt} className="focus-ring tap rounded-xl bg-sunshine px-5 py-3 font-black text-graphite">Открыть итоговый промпт</button></section>
      </main>
    </div>

    {modal && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-5" onMouseDown={e=>{if(e.currentTarget===e.target)setModal(false)}}><div className="modal-enter max-h-[94vh] w-full max-w-4xl overflow-hidden rounded-t-[26px] bg-paper shadow-2xl sm:rounded-[26px]"><div className="flex items-start justify-between border-b border-black/10 p-5 md:p-6"><div className="flex gap-4"><div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${mode==='wow'?'bg-coral text-white':'bg-cobalt text-white'}`}>{mode==='wow'?<Zap/>:<Gamepad2/>}</div><div><div className="text-[10px] font-black tracking-[.16em] text-cobalt">ГОТОВО К ГЕНЕРАЦИИ</div><h2 className="display-font mt-1 text-2xl font-black">Промпт: {selected.name}</h2><p className="mt-1 text-xs text-black/50">Проверьте текст, при необходимости отредактируйте и скопируйте его в генератор сайта.</p></div></div><button onClick={()=>setModal(false)} className="focus-ring rounded-xl border border-black/10 bg-white p-2"><X className="h-5 w-5"/></button></div><div className="p-5 md:p-6"><textarea value={promptDraft || generatedPrompt} onChange={e=>setPromptDraft(e.target.value)} className="focus-ring h-[48vh] w-full resize-none rounded-2xl border-0 bg-graphite p-4 font-mono text-[12px] leading-6 text-white outline-none md:text-[13px]"/><div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end"><button onClick={()=>setPromptDraft(generatedPrompt)} className="focus-ring tap flex items-center justify-center gap-2 rounded-xl border-2 border-black/10 bg-white px-4 py-3 text-sm font-black"><RefreshCw className="h-4 w-4"/>Обновить</button><button onClick={copyPrompt} className="focus-ring tap flex items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-3 text-sm font-black text-white">{copied?<Check className="h-4 w-4"/>:<Clipboard className="h-4 w-4"/>}{copied?'Скопировано':'Скопировать промпт'}</button></div></div></div></div>}
  </div>
}

export default App
