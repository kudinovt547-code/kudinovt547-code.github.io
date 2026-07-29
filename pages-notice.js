window.addEventListener("DOMContentLoaded", () => {
  const topicBank = {
    places: [
      "Музей истории Обуховского завода",
      "Историко-краеведческий музей «Невская застава»",
      "Интерактивный центр истории Петербургского метрополитена",
      "Музей городского электрического транспорта",
      "Музей мостов",
      "Центральный музей связи имени А. С. Попова",
      "Центральный музей почвоведения имени В. В. Докучаева",
      "Музейный комплекс «Вселенная воды»",
      "Подводная лодка Д-2 «Народоволец»",
      "Музей прикладного искусства Академии Штиглица",
      "Музей петербургского авангарда в доме Матюшина",
      "Музей Императорского фарфорового завода",
      "Музей маячной службы в Кронштадте",
      "Форт «Риф» в Кронштадте",
      "Левашовский хлебозавод",
      "Экотропа «Западный Котлин»",
      "Дудергофские высоты",
      "Заказник «Сестрорецкое болото»",
      "Заказник «Комаровский берег»",
    ],
    collections: [
      "три малых районных музея вне исторического центра",
      "три промышленных музея при петербургских предприятиях",
      "три конструктивистских жилмассива в разных районах",
      "три официальные экотропы в границах Санкт-Петербурга",
      "три островных маршрута вдали от главных достопримечательностей",
      "три публичные точки наблюдения за промышленной архитектурой",
      "три места, где можно увидеть историю петербургского транспорта",
      "три тихих усадебных парка на окраинах Петербурга",
      "три оборонительных объекта без специальных разрешений",
      "три места городской науки и инженерной памяти",
    ],
    nearby: [
      "три места для утреннего кофе и короткой архитектурной прогулки",
      "три небольших музея в пешем радиусе отеля",
      "три тихих зелёных места для паузы",
      "три точки у воды для вечерней прогулки",
      "три архитектурные детали за одну прогулку",
    ],
    "fake-news": [
      "свежий официальный инфоповод о городском транспорте",
      "актуальное изменение правил провоза багажа",
      "вирусный туристический слух с официальной проверкой",
      "свежая новость индустрии гостеприимства",
    ],
    isekai: [
      "современная привычка путешественника сталкивается с Петербургом XVIII века",
      "смартфон героя оказывается бесполезен в историческом городе",
      "современная профессия внутри городской системы другой эпохи",
      "попытка предупредить о реальном историческом событии",
    ],
    traditions: [
      "один конкретный ритуал гостеприимства",
      "один ритуал совместной еды",
      "одна практика приветствия или прощания",
      "одна ремесленная праздничная практика",
    ],
    hidden: [
      "редкое природное место с легальным доступом",
      "промышленное наследие, которое видно из публичного пространства",
      "удалённый остров или берег с честной логистикой",
      "сезонное природное явление и безопасная точка наблюдения",
    ],
    hacks: [
      "как выбрать способ оплаты городского транспорта",
      "как выбрать маршрут из аэропорта",
      "как выбрать мобильный интернет в поездке",
      "где оставить багаж между выселением и поездом",
    ],
  };

  const historyKey = "port-comfort:pages-topic-history:v1";
  const form = document.querySelector(".fullpost-builder form");
  const input = document.querySelector("#brief-topic");
  const autofill = document.querySelector(".autofill-button");
  const generate = document.querySelector(".generate-bar button");
  const generateCopy = document.querySelector(".generate-bar div");
  const historyNote = document.querySelector(".topic-history-note small");
  const rubricInputs = [...document.querySelectorAll('input[name="rubric"]')];
  let rubricId = rubricInputs.find((item) => item.checked)?.value || "places";
  let history = [];

  try {
    history = JSON.parse(window.localStorage.getItem(historyKey) || "[]");
    if (!Array.isArray(history)) history = [];
  } catch {
    history = [];
  }

  const updateHistoryNote = () => {
    const count = history.filter((item) => item.rubricId === rubricId).length;
    if (historyNote) {
      historyNote.textContent = count
        ? `Не повторяем ${count} последних тем этой рубрики.`
        : "История уникальности пуста — первый выбор станет точкой отсчёта.";
    }
  };

  const pickTopic = () => {
    const bank = topicBank[rubricId] || topicBank.places;
    const used = new Set(
      history.filter((item) => item.rubricId === rubricId).map((item) => item.topic),
    );
    const fresh = bank.filter((topic) => !used.has(topic) && topic !== input?.value);
    const candidates = fresh.length ? fresh : bank.filter((topic) => topic !== input?.value);
    const topic = candidates[Math.floor(Math.random() * candidates.length)] || bank[0];
    if (input) input.value = topic;
    history = [{ rubricId, topic }, ...history.filter((item) => (
      item.rubricId !== rubricId || item.topic !== topic
    ))].slice(0, 80);
    window.localStorage.setItem(historyKey, JSON.stringify(history));
    updateHistoryNote();
  };

  rubricInputs.forEach((radio) => {
    radio.addEventListener("change", () => {
      rubricId = radio.value;
      pickTopic();
    });
  });
  autofill?.addEventListener("click", pickTopic);

  if (generate) {
    generate.type = "button";
    generate.disabled = true;
    generate.textContent = "Генерация требует backend";
  }

  if (generateCopy) {
    const note = document.createElement("span");
    note.textContent = "Это публичная статическая витрина. Автоподбор тем работает, но запуск Tavily и PDF результата требуют отдельного сервера.";
    note.style.color = "rgb(155, 44, 44)";
    note.style.fontWeight = "700";
    generateCopy.appendChild(note);
  }

  form?.addEventListener("submit", (event) => event.preventDefault());
  updateHistoryNote();
});
