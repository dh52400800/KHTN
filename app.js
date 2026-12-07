let currentExamDuration = 60;
let currentReviewContext = 'exam'; // Biến theo dõi xem màn hình chi tiết đang mở từ bài thi hay từ ôn tập
let currentSubjectKey = '';

let questions = [];
let userAnswers = {};
let flaggedQuestions = new Set();
let currentIdx = 0;
let timerInterval;
let timeLeft = 60 * 60;
const alphabet = ['A', 'B', 'C', 'D', 'E', 'F'];

// Chạy tự động khi tải trang
window.onload = function () {
    renderSubjectBoxes();
    renderLeaderboard();
};

function getQuestionCountLabel(subject) {
    const data = subject.data || [];
    const tfCount = data.filter(q => q.type === 'true-false').length;
    const essayCount = data.filter(q => q.type === 'essay').length;
    if (essayCount === data.length && data.length > 0) return `${data.length} bài`;
    if (tfCount === data.length && data.length > 0) {
        const totalStmts = data.reduce((sum, q) => sum + (q.statements ? q.statements.length : 0), 0);
        return `${data.length} câu (${totalStmts} ý)`;
    }
    return `${data.length} câu`;
}

function getSubjectIcon(subject) {
    const data = subject.data || [];
    if (data.length > 0 && data.every(q => q.type === 'essay')) return '✍️';
    if (data.length > 0 && data.every(q => q.type === 'true-false')) return '✅';
    if (data.some(q => q.type === 'true-false')) return '🧪';
    return '📚';
}

function renderSubjectBoxes() {
    const container = document.getElementById('subjects-container');
    if (!container) return;
    container.innerHTML = '';

    for (const key in allSubjects) {
        const subject = allSubjects[key];
        const countLabel = getQuestionCountLabel(subject);
        const icon = getSubjectIcon(subject);
        const duration = subject.durationMinutes || 60;

        const box = document.createElement('div');
        box.className = `bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-500 cursor-pointer transition-all duration-200 transform hover:-translate-y-1 flex flex-col justify-between`;

        // Sự kiện click vào box mở Popup thi
        box.onclick = () => showConfirmModal(key);

        box.innerHTML = `
            <div>
                <div class="text-3xl mb-3">${icon}</div>
                <h3 class="text-lg font-bold text-slate-800 mb-1 leading-snug">${subject.name}</h3>
            </div>
            
            <div class="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 font-bold mb-3">
                <span class="flex items-center gap-1">📝 ${countLabel}</span>
                <span class="flex items-center gap-1">⏱️ ${duration} phút</span>
            </div>

            <button onclick="event.stopPropagation(); showStudyMaterial('${key}')" class="w-full mt-auto py-2.5 bg-green-50 text-green-600 font-bold rounded-xl hover:bg-green-100 transition border border-green-200 flex items-center justify-center gap-2 active:scale-95">
                <span>📖</span> Xem tài liệu ôn tập
            </button>
        `;

        container.appendChild(box);
    }
}

function toggleSingleSolution(btn) {
    const card = btn.closest('.study-card');
    const box = card ? card.querySelector('.solution-box') : null;
    if (!box) return;
    const isHidden = box.classList.toggle('hidden');
    btn.innerText = isHidden ? '👁️ Xem lời giải' : '🙈 Ẩn lời giải';
}

function toggleAllSolutions() {
    const boxes = document.querySelectorAll('#review-content .solution-box');
    const toggleBtn = document.getElementById('toggle-all-solutions-btn');
    if (!boxes.length) return;
    const anyHidden = Array.from(boxes).some(b => b.classList.contains('hidden'));
    boxes.forEach(b => {
        if (anyHidden) b.classList.remove('hidden');
        else b.classList.add('hidden');
    });
    document.querySelectorAll('#review-content .single-solution-btn').forEach(btn => {
        btn.innerText = anyHidden ? '🙈 Ẩn lời giải' : '👁️ Xem lời giải';
    });
    if (toggleBtn) {
        toggleBtn.innerText = anyHidden ? 'Thu gọn tất cả lời giải' : 'Hiện tất cả lời giải';
    }
}

function renderExplanationBox(text) {
    if (!text) return '';
    return `
        <div class="mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs md:text-sm leading-relaxed">
            <span class="font-bold">💡 Giải thích:</span> ${text}
        </div>
    `;
}

// Hiển thị tài liệu ôn tập
function showStudyMaterial(key) {
    const subject = allSubjects[key];
    if (!subject) return;

    currentReviewContext = 'study';
    const data = subject.data;

    const titleEl = document.getElementById('review-title');
    if (titleEl) titleEl.innerText = `Tài liệu ôn tập: ${subject.name}`;

    const toggleAllBtn = document.getElementById('toggle-all-solutions-btn');
    const hasEssay = data.some(q => q.type === 'essay');
    if (toggleAllBtn) {
        if (hasEssay) {
            toggleAllBtn.classList.remove('hidden');
            toggleAllBtn.innerText = 'Thu gọn tất cả lời giải';
        } else {
            toggleAllBtn.classList.add('hidden');
        }
    }

    const container = document.getElementById('review-content');
    container.innerHTML = '';

    data.forEach((q, idx) => {
        const item = document.createElement('div');
        item.className = "study-card bg-white border rounded-xl p-4 md:p-5 shadow-sm";

        const labelPrefix = q.type === 'essay' ? `Bài ${idx + 1}` : `Câu ${idx + 1}`;
        let html = `<div class="flex justify-between items-start mb-2"><h3 class="font-bold text-slate-800 text-base"><span class="text-blue-600">${labelPrefix}:</span></h3></div>`;
        html += `<div class="text-slate-700 mb-3 font-medium text-sm md:text-base leading-relaxed">${q.question}</div>`;

        if (q.image && q.image !== "null" && q.image.trim() !== "") {
            html += `<div class="mb-3"><img src="image/${q.image}" class="max-h-56 rounded border shadow-sm mx-auto cursor-pointer" onclick="window.open(this.src, '_blank')" /></div>`;
        }

        if (q.type === 'true-false') {
            html += `<div class="space-y-2.5">`;
            q.statements.forEach((st) => {
                const badge = st.correct
                    ? `<span class="px-2.5 py-0.5 rounded bg-green-100 text-green-700 font-bold text-xs shrink-0">Đúng</span>`
                    : `<span class="px-2.5 py-0.5 rounded bg-red-100 text-red-700 font-bold text-xs shrink-0">Sai</span>`;
                html += `
                    <div class="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                        <div class="flex items-start justify-between gap-3">
                            <div class="text-sm md:text-base text-slate-800"><span class="font-bold text-blue-700">${st.label})</span> ${st.text}</div>
                            ${badge}
                        </div>
                        ${st.explanation ? `<p class="mt-2 text-xs md:text-sm text-slate-600 border-t border-slate-200 pt-2">💡 ${st.explanation}</p>` : ''}
                    </div>
                `;
            });
            html += `</div>`;
        } else if (q.type === 'essay') {
            html += `
                <div class="mt-3">
                    <button onclick="toggleSingleSolution(this)" class="single-solution-btn px-3 py-1.5 rounded-lg bg-green-50 text-green-700 border border-green-200 font-bold text-xs hover:bg-green-100 transition">
                        🙈 Ẩn lời giải
                    </button>
                    <div class="solution-box mt-3 p-4 rounded-xl bg-green-50/60 border border-green-200 text-slate-800 leading-relaxed">
                        <div class="font-bold text-green-800 text-xs uppercase tracking-wider mb-2">Hướng dẫn giải chi tiết</div>
                        ${q.solution || ''}
                    </div>
                </div>
            `;
        } else {
            html += `<div class="space-y-2">`;
            q.options.forEach((opt, optIdx) => {
                let optClass = "p-2.5 rounded-lg border flex items-start ";
                let icon = `<div class="w-5 h-5 border rounded flex items-center justify-center mr-2 text-[10px] font-bold text-slate-400 mt-0.5 shrink-0">${alphabet[optIdx]}</div>`;

                if (optIdx === q.correctIndex) {
                    optClass += "bg-green-50 border-green-500 text-green-800 font-bold";
                    icon = `<div class="w-5 h-5 bg-green-500 text-white rounded flex items-center justify-center mr-2 text-[10px] font-bold mt-0.5 shrink-0">✓</div>`;
                } else {
                    optClass += "bg-white border-slate-200 text-slate-500 opacity-80";
                }
                html += `<div class="${optClass}">${icon}<span class="text-sm">${opt}</span></div>`;
            });
            html += `</div>`;
            html += renderExplanationBox(q.explanation);
        }

        item.innerHTML = html;
        container.appendChild(item);
    });

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('review-screen').classList.remove('hidden');
    document.getElementById('review-screen').scrollTop = 0;
}

function showConfirmModal(key) {
    const subject = allSubjects[key];
    if (!subject) return;

    const modal = document.getElementById('confirm-modal');
    document.getElementById('modal-subject-name').innerText = subject.name;
    document.getElementById('modal-subject-info').innerText = `Số lượng: ${getQuestionCountLabel(subject)} | Thời gian: ${subject.durationMinutes || 60} phút`;

    const confirmBtn = document.getElementById('modal-confirm-btn');
    confirmBtn.onclick = () => {
        closeConfirmModal();
        startExam(key);
    };

    modal.classList.remove('hidden');
}

function closeConfirmModal() {
    document.getElementById('confirm-modal').classList.add('hidden');
}

function startExam(key) {
    const subject = allSubjects[key];
    const currentData = subject.data;

    if (!currentData || currentData.length === 0) {
        alert("Môn học này chưa có dữ liệu câu hỏi!");
        return;
    }

    currentSubjectKey = key;
    currentExamDuration = subject.durationMinutes || 60;
    timeLeft = currentExamDuration * 60;

    // Giữ thứ tự gốc cho Tự luận; xáo trộn theo từng phần nếu là đề hỗn hợp; xáo trộn bình thường nếu thuần trắc nghiệm
    const hasEssay = currentData.some(q => q.type === 'essay');
    const hasMcq = currentData.some(q => !q.type || q.type === 'mcq');
    const hasTf = currentData.some(q => q.type === 'true-false');

    if (hasEssay) {
        questions = [...currentData];
    } else if (hasMcq && hasTf) {
        const mcqs = currentData.filter(q => !q.type || q.type === 'mcq').sort(() => 0.5 - Math.random());
        const tfs = currentData.filter(q => q.type === 'true-false').sort(() => 0.5 - Math.random());
        questions = [...mcqs, ...tfs];
    } else {
        questions = [...currentData].sort(() => 0.5 - Math.random());
    }

    userAnswers = {};
    flaggedQuestions.clear();
    currentIdx = 0;

    // Reset timer style nếu lần trước có animate-pulse
    [document.getElementById('desktop-timer'), document.getElementById('mobile-timer')].forEach(el => {
        if (el) el.classList.remove('animate-pulse');
    });

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');

    renderGrids();
    loadQuestion(0);
    startTimer();
}

function startTimer() {
    const timerDisplays = [document.getElementById('desktop-timer'), document.getElementById('mobile-timer')];
    clearInterval(timerInterval);
    const updateDisplay = () => {
        const m = Math.floor(timeLeft / 60);
        const s = timeLeft % 60;
        const text = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        timerDisplays.forEach(el => {
            if (el) {
                el.innerText = text;
                if (timeLeft < 300) el.classList.add('text-red-500', 'bg-red-50', 'animate-pulse');
            }
        });
    };
    updateDisplay();

    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            submitExam(true);
            return;
        }
        timeLeft--;
        updateDisplay();
    }, 1000);
}

function loadQuestion(index) {
    if (index < 0 || index >= questions.length) return;
    currentIdx = index;
    const q = questions[currentIdx];

    const idxText = (currentIdx + 1).toString().padStart(2, '0');
    document.getElementById('display-q-idx').innerText = idxText;
    document.getElementById('mobile-idx').innerText = idxText;

    document.getElementById('q-text').innerHTML = q.question;

    const isFlagged = flaggedQuestions.has(currentIdx);
    updateFlagBtn('btn-flag', isFlagged, true);
    updateFlagBtn('mobile-flag-btn', isFlagged, false);

    const imgContainer = document.getElementById('img-container');
    const imgEl = document.getElementById('q-image');
    const optionsWrapper = document.getElementById('options-wrapper');

    if (q.image && q.image !== "null" && q.image.trim() !== "") {
        imgEl.src = "image/" + q.image;
        imgContainer.classList.remove('hidden');
        imgContainer.classList.add('flex');
        optionsWrapper.classList.remove('md:w-full');
        optionsWrapper.classList.add('md:w-7/12');
    } else {
        imgContainer.classList.add('hidden');
        imgContainer.classList.remove('flex');
        optionsWrapper.classList.remove('md:w-7/12');
        optionsWrapper.classList.add('md:w-full');
    }

    const optsContainer = document.getElementById('options-container');
    optsContainer.innerHTML = '';

    if (q.type === 'true-false') {
        const currentMap = userAnswers[currentIdx] || {};
        q.statements.forEach((st, stIdx) => {
            const chosen = currentMap[stIdx];
            const card = document.createElement('div');
            card.className = `p-4 rounded-xl border-2 transition-all bg-white ${chosen !== undefined ? 'border-blue-300 bg-blue-50/20' : 'border-slate-200'}`;

            card.innerHTML = `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="text-slate-700 font-medium text-base leading-snug">
                        <span class="font-bold text-blue-700 mr-1">${st.label})</span> ${st.text}
                    </div>
                    <div class="flex gap-2 shrink-0">
                        <button type="button" onclick="selectTrueFalse(${stIdx}, true)"
                            class="px-4 py-2 rounded-lg font-bold text-sm border-2 transition active:scale-95 ${chosen === true ? 'bg-green-600 border-green-600 text-white shadow' : 'bg-white border-slate-300 text-slate-600 hover:border-green-400'}">
                            Đúng
                        </button>
                        <button type="button" onclick="selectTrueFalse(${stIdx}, false)"
                            class="px-4 py-2 rounded-lg font-bold text-sm border-2 transition active:scale-95 ${chosen === false ? 'bg-red-600 border-red-600 text-white shadow' : 'bg-white border-slate-300 text-slate-600 hover:border-red-400'}">
                            Sai
                        </button>
                    </div>
                </div>
            `;
            optsContainer.appendChild(card);
        });
    } else if (q.type === 'essay') {
        const saved = userAnswers[currentIdx] || { text: '', done: false };
        const wrapper = document.createElement('div');
        wrapper.className = 'space-y-4';

        wrapper.innerHTML = `
            <div>
                <label class="block text-xs font-bold uppercase text-slate-400 mb-2">Nháp / Bài làm của bạn (tùy chọn):</label>
                <textarea id="essay-input" rows="5" placeholder="Nhập lời giải, công thức hoặc ghi chú tự luyện..."
                    class="w-full p-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none text-slate-700 text-sm md:text-base resize-y"></textarea>
            </div>
            <div class="flex flex-wrap gap-3">
                <button type="button" onclick="toggleEssayDone()"
                    class="px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition active:scale-95 ${saved.done ? 'bg-green-600 border-green-600 text-white shadow' : 'bg-white border-green-500 text-green-700 hover:bg-green-50'}">
                    ${saved.done ? '✓ Đã hoàn thành bài này' : '✓ Đánh dấu đã làm xong'}
                </button>
                <button type="button" onclick="toggleQuizEssaySolution()"
                    id="quiz-essay-sol-btn"
                    class="px-4 py-2.5 rounded-xl font-bold text-sm bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition">
                    👁️ Xem gợi ý / Lời giải
                </button>
            </div>
            <div id="quiz-essay-solution" class="hidden p-4 rounded-xl bg-green-50 border border-green-200 text-slate-800 leading-relaxed">
                <div class="font-bold text-green-800 text-xs uppercase tracking-wider mb-2">Hướng dẫn giải chi tiết</div>
                ${q.solution || ''}
            </div>
        `;
        optsContainer.appendChild(wrapper);

        const textarea = document.getElementById('essay-input');
        textarea.value = saved.text || '';
        textarea.addEventListener('input', (e) => {
            const cur = userAnswers[currentIdx] || { text: '', done: false };
            cur.text = e.target.value;
            userAnswers[currentIdx] = cur;
            renderGrids();
        });
    } else {
        q.options.forEach((optText, optIdx) => {
            const btn = document.createElement('div');
            const isSelected = userAnswers[currentIdx] === optIdx;
            const letter = alphabet[optIdx] || '?';

            btn.className = `group p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-start select-none touch-manipulation
                ${isSelected ? 'border-blue-600 bg-blue-50/50 shadow-md ring-1 ring-blue-200' : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'}`;

            btn.innerHTML = `
                <div class="w-8 h-8 rounded-lg border flex-shrink-0 flex items-center justify-center mr-3 font-bold text-sm transition-colors
                    ${isSelected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 text-slate-500 bg-slate-50'}">
                    ${letter}
                </div>
                <span class="text-slate-700 font-medium text-base md:text-lg leading-snug mt-0.5">${optText}</span>
            `;
            btn.onclick = () => selectAnswer(optIdx);
            optsContainer.appendChild(btn);
        });
    }

    const percent = ((currentIdx + 1) / questions.length) * 100;
    const bars = document.querySelectorAll('#progress-bar');
    bars.forEach(b => b.style.width = `${percent}%`);

    renderGrids();
    if (window.innerWidth < 768) document.getElementById('question-area').scrollTop = 0;
}

function toggleQuizEssaySolution() {
    const box = document.getElementById('quiz-essay-solution');
    const btn = document.getElementById('quiz-essay-sol-btn');
    if (!box || !btn) return;
    const isHidden = box.classList.toggle('hidden');
    btn.innerText = isHidden ? '👁️ Xem gợi ý / Lời giải' : '🙈 Ẩn gợi ý / Lời giải';
}

function toggleEssayDone() {
    const cur = userAnswers[currentIdx] || { text: '', done: false };
    cur.done = !cur.done;
    userAnswers[currentIdx] = cur;
    loadQuestion(currentIdx);
}

function selectTrueFalse(stIdx, val) {
    if (!userAnswers[currentIdx] || typeof userAnswers[currentIdx] !== 'object') {
        userAnswers[currentIdx] = {};
    }
    userAnswers[currentIdx][stIdx] = val;
    loadQuestion(currentIdx);
}

function updateFlagBtn(id, isFlagged, isDesktop) {
    const btn = document.getElementById(id);
    if (!btn) return;
    if (isDesktop) {
        if (isFlagged) {
            btn.className = "flex items-center gap-2 px-4 py-2 rounded-lg border border-yellow-500 bg-yellow-100 text-yellow-800 transition text-sm font-bold";
            btn.innerHTML = "<span>🚩</span> Đã đánh dấu";
        } else {
            btn.className = "flex items-center gap-2 px-4 py-2 rounded-lg border border-yellow-400 text-yellow-600 hover:bg-yellow-50 transition text-sm font-bold";
            btn.innerHTML = "<span>🚩</span> Đánh dấu";
        }
    } else {
        btn.className = isFlagged ? "text-yellow-500 p-2" : "text-slate-300 hover:text-yellow-500 p-2";
    }
}

function selectAnswer(optIdx) {
    userAnswers[currentIdx] = optIdx;
    loadQuestion(currentIdx);
}

function markQuestion() {
    if (flaggedQuestions.has(currentIdx)) flaggedQuestions.delete(currentIdx);
    else flaggedQuestions.add(currentIdx);
    loadQuestion(currentIdx);
}

function nextQuestion() { if (currentIdx < questions.length - 1) loadQuestion(currentIdx + 1); }
function prevQuestion() { if (currentIdx > 0) loadQuestion(currentIdx - 1); }

function renderGrids() {
    renderSingleGrid('desktop-grid');
    renderSingleGrid('mobile-grid');
}

function isQuestionAnswered(q, idx) {
    const ans = userAnswers[idx];
    if (q.type === 'true-false') {
        if (!ans) return 'none';
        const answeredCount = Object.keys(ans).length;
        if (answeredCount === 0) return 'none';
        return answeredCount >= q.statements.length ? 'full' : 'partial';
    }
    if (q.type === 'essay') {
        if (ans && (ans.done || (ans.text && ans.text.trim() !== ''))) return 'full';
        return 'none';
    }
    return userAnswers.hasOwnProperty(idx) ? 'full' : 'none';
}

function renderSingleGrid(elementId) {
    const grid = document.getElementById(elementId);
    if (!grid) return;
    grid.innerHTML = '';

    questions.forEach((q, i) => {
        const btn = document.createElement('button');
        btn.innerText = i + 1;
        let baseClass = "h-10 w-full rounded font-bold text-sm transition-all duration-200 border shadow-sm ";

        const status = isQuestionAnswered(q, i);
        if (flaggedQuestions.has(i)) baseClass += "bg-yellow-400 border-yellow-500 text-white";
        else if (status === 'full') baseClass += "bg-green-500 border-green-600 text-white";
        else if (status === 'partial') baseClass += "bg-emerald-100 border-emerald-400 text-emerald-800";
        else baseClass += "bg-white border-slate-200 text-slate-500";

        if (i === currentIdx) baseClass += " active-question ring-2 ring-blue-400 ring-offset-1";

        btn.className = baseClass;
        btn.onclick = () => {
            loadQuestion(i);
            if (elementId === 'mobile-grid') toggleMobileDrawer();
        };
        grid.appendChild(btn);
    });
}

function toggleMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-overlay');

    if (drawer.classList.contains('drawer-closed')) {
        drawer.classList.remove('drawer-closed');
        drawer.classList.add('drawer-open');
        overlay.classList.remove('hidden');
        renderGrids();
    } else {
        drawer.classList.add('drawer-closed');
        drawer.classList.remove('drawer-open');
        overlay.classList.add('hidden');
    }
}

function submitExam(force = false) {
    if (!force && !confirm("Bạn có chắc chắn muốn nộp bài?")) return;
    clearInterval(timerInterval);

    const totalSeconds = (currentExamDuration * 60);
    const timeTakenSeconds = totalSeconds - timeLeft;
    const minutesTaken = Math.floor(timeTakenSeconds / 60);
    const secondsTaken = timeTakenSeconds % 60;
    const timeString = `${minutesTaken}p ${secondsTaken}s`;

    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    document.getElementById('time-taken-display').innerText = timeString;

    const allEssay = questions.every(q => q.type === 'essay');
    const allTf = questions.every(q => q.type === 'true-false');
    const finalScoreEl = document.getElementById('final-score');
    const scoreScaleEl = finalScoreEl.nextElementSibling;

    if (allEssay) {
        let doneCount = 0;
        questions.forEach((q, idx) => {
            const ans = userAnswers[idx];
            if (ans && (ans.done || (ans.text && ans.text.trim() !== ''))) doneCount++;
        });
        finalScoreEl.innerText = `${doneCount}/${questions.length}`;
        if (scoreScaleEl) scoreScaleEl.innerText = 'bài tự luận';
        document.getElementById('correct-count').innerText = `${doneCount}/${questions.length} bài`;
        renderLeaderboard();
        return;
    }

    if (scoreScaleEl) scoreScaleEl.innerText = '/ 10';

    if (allTf) {
        let correctStmts = 0;
        let totalStmts = 0;
        questions.forEach((q, idx) => {
            const ans = userAnswers[idx] || {};
            q.statements.forEach((st, stIdx) => {
                totalStmts++;
                if (ans[stIdx] === st.correct) correctStmts++;
            });
        });
        const score = totalStmts > 0 ? (correctStmts / totalStmts) * 10 : 0;
        finalScoreEl.innerText = score.toFixed(1);
        document.getElementById('correct-count').innerText = `${correctStmts}/${totalStmts} ý`;
        saveScoreToLeaderboard(score, timeTakenSeconds);
        renderLeaderboard();
        return;
    }

    // MCQ hoặc hỗn hợp MCQ + Đúng/Sai
    let earnedPoints = 0;
    let mcqCorrect = 0;
    let mcqTotal = 0;
    let tfCorrectStmts = 0;
    let tfTotalStmts = 0;

    questions.forEach((q, idx) => {
        if (q.type === 'true-false') {
            const ans = userAnswers[idx] || {};
            let qCorrect = 0;
            q.statements.forEach((st, stIdx) => {
                tfTotalStmts++;
                if (ans[stIdx] === st.correct) {
                    qCorrect++;
                    tfCorrectStmts++;
                }
            });
            earnedPoints += q.statements.length > 0 ? (qCorrect / q.statements.length) : 0;
        } else {
            mcqTotal++;
            if (userAnswers[idx] === q.correctIndex) {
                mcqCorrect++;
                earnedPoints += 1;
            }
        }
    });

    const score = questions.length > 0 ? (earnedPoints / questions.length) * 10 : 0;
    finalScoreEl.innerText = score.toFixed(1);
    if (tfTotalStmts > 0) {
        document.getElementById('correct-count').innerText = `${mcqCorrect}/${mcqTotal} TN & ${tfCorrectStmts}/${tfTotalStmts} ý Đ/S`;
    } else {
        document.getElementById('correct-count').innerText = `${mcqCorrect}/${questions.length}`;
    }

    saveScoreToLeaderboard(score, timeTakenSeconds);
    renderLeaderboard();
}

function saveScoreToLeaderboard(score, timeSeconds) {
    const now = new Date();
    const dateStr = `${now.getDate()}/${now.getMonth() + 1} ${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
    const newEntry = {
        date: dateStr,
        score: parseFloat(score.toFixed(2)),
        timeSeconds: timeSeconds,
        timeString: `${Math.floor(timeSeconds / 60)}p ${timeSeconds % 60}s`
    };
    let leaderboard = JSON.parse(localStorage.getItem('quiz_leaderboard')) || [];
    leaderboard.push(newEntry);
    leaderboard.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.timeSeconds - b.timeSeconds;
    });
    if (leaderboard.length > 5) leaderboard = leaderboard.slice(0, 5);
    localStorage.setItem('quiz_leaderboard', JSON.stringify(leaderboard));
}

function renderLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('quiz_leaderboard')) || [];
    const tbody = document.getElementById('leaderboard-body');
    tbody.innerHTML = '';
    if (leaderboard.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="px-3 py-2 text-center text-slate-400 text-xs">Chưa có dữ liệu</td></tr>`;
        return;
    }
    leaderboard.forEach((entry, index) => {
        let rankClass = "";
        let icon = `#${index + 1}`;
        if (index === 0) { rankClass = "rank-1 font-bold"; icon = "🥇"; }
        else if (index === 1) { rankClass = "rank-2 font-bold"; icon = "🥈"; }
        else if (index === 2) { rankClass = "rank-3 font-bold"; icon = "🥉"; }
        const row = document.createElement('tr');
        row.className = `border-b border-slate-50 hover:bg-slate-50 ${rankClass}`;
        row.innerHTML = `<td class="px-3 py-2 font-medium">${icon}</td><td class="px-3 py-2 text-xs text-slate-500">${entry.date}</td><td class="px-3 py-2 text-right font-bold text-blue-600">${entry.score}</td><td class="px-3 py-2 text-right text-xs font-mono">${entry.timeString}</td>`;
        tbody.appendChild(row);
    });
}

function clearHistory() {
    if (confirm("Xóa lịch sử?")) {
        localStorage.removeItem('quiz_leaderboard');
        renderLeaderboard();
    }
}

function reviewExam() {
    currentReviewContext = 'exam';
    document.getElementById('result-screen').classList.add('hidden');
    document.getElementById('review-screen').classList.remove('hidden');

    const titleEl = document.getElementById('review-title');
    if (titleEl) titleEl.innerText = 'Chi Tiết Bài Làm';
    const toggleAllBtn = document.getElementById('toggle-all-solutions-btn');
    if (toggleAllBtn) toggleAllBtn.classList.add('hidden');

    const container = document.getElementById('review-content');
    container.innerHTML = '';

    questions.forEach((q, idx) => {
        const item = document.createElement('div');
        item.className = "bg-white border rounded-xl p-4 shadow-sm";

        if (q.type === 'true-false') {
            const ans = userAnswers[idx] || {};
            let rightCount = 0;
            q.statements.forEach((st, stIdx) => {
                if (ans[stIdx] === st.correct) rightCount++;
            });
            const statusBadge = `<span class="bg-blue-100 text-blue-700 px-2 py-1 rounded text-[10px] font-bold uppercase">Đúng ${rightCount}/${q.statements.length} ý</span>`;
            let html = `<div class="flex justify-between items-start mb-2"><h3 class="font-bold text-slate-800 text-base"><span class="text-blue-600">Câu ${idx + 1}:</span> ${statusBadge}</h3></div>`;
            html += `<div class="text-slate-700 mb-3 font-medium text-sm md:text-base">${q.question}</div>`;

            if (q.image && q.image !== "null" && q.image.trim() !== "") {
                html += `<div class="mb-3"><img src="image/${q.image}" class="max-h-48 rounded border shadow-sm mx-auto" /></div>`;
            }

            html += `<div class="space-y-2">`;
            q.statements.forEach((st, stIdx) => {
                const chosen = ans[stIdx];
                const isRight = chosen === st.correct;
                const borderClass = chosen === undefined
                    ? 'border-slate-200 bg-slate-50'
                    : (isRight ? 'border-green-400 bg-green-50/70' : 'border-red-400 bg-red-50/70');
                const userLabel = chosen === undefined ? 'Chưa chọn' : (chosen ? 'Đúng' : 'Sai');
                const correctLabel = st.correct ? 'Đúng' : 'Sai';

                html += `
                    <div class="p-3 rounded-lg border ${borderClass}">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div class="text-sm text-slate-800"><span class="font-bold">${st.label})</span> ${st.text}</div>
                            <div class="flex items-center gap-2 text-xs font-bold shrink-0">
                                <span class="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">Bạn chọn: ${userLabel}</span>
                                <span class="px-2 py-0.5 rounded ${st.correct ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}">Đáp án: ${correctLabel}</span>
                            </div>
                        </div>
                        ${st.explanation ? `<p class="mt-2 text-xs text-slate-600">💡 ${st.explanation}</p>` : ''}
                    </div>
                `;
            });
            html += `</div>`;
            item.innerHTML = html;
            container.appendChild(item);
            return;
        }

        if (q.type === 'essay') {
            const ans = userAnswers[idx] || { text: '', done: false };
            const statusBadge = (ans.done || (ans.text && ans.text.trim() !== ''))
                ? `<span class="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold uppercase">Đã làm</span>`
                : `<span class="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[10px] font-bold uppercase">Chưa làm</span>`;

            let html = `<div class="flex justify-between items-start mb-2"><h3 class="font-bold text-slate-800 text-base"><span class="text-blue-600">Bài ${idx + 1}:</span> ${statusBadge}</h3></div>`;
            html += `<div class="text-slate-700 mb-3 font-medium text-sm md:text-base">${q.question}</div>`;

            if (q.image && q.image !== "null" && q.image.trim() !== "") {
                html += `<div class="mb-3"><img src="image/${q.image}" class="max-h-48 rounded border shadow-sm mx-auto" /></div>`;
            }
            if (ans.text && ans.text.trim() !== '') {
                html += `<div class="mb-3 p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700"><div class="font-bold text-xs text-slate-500 uppercase mb-1">Bài làm của bạn:</div><div class="whitespace-pre-wrap">${ans.text.replace(/</g, '&lt;')}</div></div>`;
            }
            html += `<div class="p-4 rounded-xl bg-green-50/60 border border-green-200 text-slate-800 leading-relaxed"><div class="font-bold text-green-800 text-xs uppercase tracking-wider mb-2">Hướng dẫn giải chi tiết</div>${q.solution || ''}</div>`;
            item.innerHTML = html;
            container.appendChild(item);
            return;
        }

        const userChoice = userAnswers[idx];
        const isCorrect = userChoice === q.correctIndex;
        const isSkipped = userChoice === undefined;

        let statusBadge = "";
        if (isCorrect) statusBadge = `<span class="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold uppercase">Đúng</span>`;
        else if (isSkipped) statusBadge = `<span class="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[10px] font-bold uppercase">Bỏ qua</span>`;
        else statusBadge = `<span class="bg-red-100 text-red-700 px-2 py-1 rounded text-[10px] font-bold uppercase">Sai</span>`;

        let html = `<div class="flex justify-between items-start mb-2"><h3 class="font-bold text-slate-800 text-base"><span class="text-blue-600">Câu ${idx + 1}:</span> ${statusBadge}</h3></div><p class="text-slate-700 mb-3 font-medium text-sm md:text-base">${q.question}</p>`;

        if (q.image && q.image !== "null" && q.image.trim() !== "") {
            html += `<div class="mb-3"><img src="image/${q.image}" class="max-h-40 rounded border shadow-sm mx-auto" /></div>`;
        }

        html += `<div class="space-y-2">`;
        q.options.forEach((opt, optIdx) => {
            let optClass = "p-2 rounded border flex items-start ";
            let icon = `<div class="w-5 h-5 border rounded flex items-center justify-center mr-2 text-[10px] font-bold text-slate-400 mt-0.5 shrink-0">${alphabet[optIdx]}</div>`;
            if (optIdx === q.correctIndex) {
                optClass += "bg-green-50 border-green-500 text-green-800 font-bold";
                icon = `<div class="w-5 h-5 bg-green-500 text-white rounded flex items-center justify-center mr-2 text-[10px] font-bold mt-0.5 shrink-0">✓</div>`;
            } else if (optIdx === userChoice) {
                optClass += "bg-red-50 border-red-500 text-red-800";
                icon = `<div class="w-5 h-5 bg-red-500 text-white rounded flex items-center justify-center mr-2 text-[10px] font-bold mt-0.5 shrink-0">✕</div>`;
            } else {
                optClass += "bg-white border-slate-200 text-slate-500 opacity-70";
            }
            html += `<div class="${optClass}">${icon}<span class="text-sm">${opt}</span></div>`;
        });
        html += `</div>`;
        html += renderExplanationBox(q.explanation);
        item.innerHTML = html;
        container.appendChild(item);
    });
}

function closeReview() {
    document.getElementById('review-screen').classList.add('hidden');

    if (currentReviewContext === 'study') {
        document.getElementById('start-screen').classList.remove('hidden');
    } else {
        document.getElementById('result-screen').classList.remove('hidden');
    }
}

function exitExam() {
    if (confirm("Bạn có chắc chắn muốn thoát? Bài làm hiện tại sẽ không được lưu.")) {
        clearInterval(timerInterval);
        document.getElementById('quiz-screen').classList.add('hidden');
        document.getElementById('start-screen').classList.remove('hidden');
    }
}
