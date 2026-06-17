// ====================================
// ====== VIEW: DASHBOARD ======
// ====================================
function getDashboard() {
  const activeWh = appState.projects.find(p => p.id === appState.activeWarehouseId) || appState.projects[0];
  return `
  <div class="space-y-5">
    <div class="bg-white border-l-4 p-4 rounded-xl flex items-center justify-between shadow-sm" style="border-color: ${activeWh.color}">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg flex items-center justify-center text-white font-black text-sm" style="background: ${activeWh.color}">${activeWh.id.slice(-2)}</div>
        <div>
          <h2 class="text-xs font-bold text-slate-800">محیط کاری فعال: ${activeWh.name}</h2>
          <p class="text-[10px] text-slate-500 mt-0.5">لوکیشن فیزیکی: ${activeWh.location} | پیشرفت انبار: ${activeWh.percent}٪</p>
        </div>
      </div>
      <span class="text-[10px] font-bold px-2 py-1 rounded-full text-white bg-slate-800">انبار فعال</span>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      ${[
        {label:'کل رکوردهای انبارها',val:'۲۰۰,۰۰۰',sub:'از ۱۴ انبار مستقل',color:'indigo',icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>'},
        {label:'اقلام شمارش شده',val:'۷۶,۲۵۰',sub:'۳۸.۱٪ کل پروژه',color:'emerald',icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'},
        {label:'اسناد تکمیل شده',val:'۴۵,۱۰۰',sub:'تایید سوپروایزر',color:'blue',icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>'},
        {label:'تغذیه MT26/49',val:'۲۲,۰۰۰',sub:'سامانه جامع نفت',color:'amber',icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>'},
      ].map(k=>`
        <div onclick="refreshKPI(this)" class="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 shadow-sm card-hover cursor-pointer transition-all active:scale-[0.98]">
          <div class="flex items-start justify-between">
            <div class="flex-1 min-w-0">
              <p class="text-[10px] font-semibold text-slate-400 uppercase tracking-wide leading-tight">${k.label}</p>
              <h3 class="kpi-val w-max text-xl md:text-2xl font-black mt-1 text-${k.color}-600">${k.val}</h3>
              <span class="kpi-sub w-max text-[10px] font-medium text-${k.color}-500 bg-${k.color}-50 px-1.5 py-0.5 rounded mt-1 inline-block">${k.sub}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-${k.color}-50 text-${k.color}-600 flex items-center justify-center shrink-0 mr-2">${k.icon}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
      <div onclick="refreshProgress(this)" class="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm cursor-pointer transition-all active:scale-[0.98]">
        <div class="flex items-center justify-between mb-5">
          <h4 class="font-bold text-slate-800 text-sm">وضعیت پیشرفت فیزیکی انبارها</h4>
          <span class="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-semibold border border-emerald-200">بروزرسانی خودکار</span>
        </div>
        <div class="space-y-4">
          ${appState.projects.slice(0,3).map(p=>`
            <div>
              <div class="flex justify-between text-xs mb-1.5">
                <span class="font-bold text-slate-700">${p.name} <span class="text-slate-400 font-normal">(${p.location})</span></span>
                <span class="progress-val font-bold" style="color:${p.color}">${p.percent}٪</span>
              </div>
              <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div class="progress-bar h-full rounded-full" data-width="${p.percent}" style="width:0%;background:${p.color};transition:width 1.2s cubic-bezier(.4,0,.2,1)"></div>
              </div>
              <div class="flex justify-between text-[10px] text-slate-400 mt-1">
                <span class="progress-val">${p.done.toLocaleString()} رکورد شمارش شده</span>
                <span class="progress-val">${p.records.toLocaleString()} کل</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="bg-slate-900 p-5 rounded-2xl shadow-xl text-white">
        <h4 class="font-bold text-sm mb-1">راهنمای تسلسل داده‌ها</h4>
        <p class="text-[10px] text-slate-400 mb-4 leading-relaxed">در این فاز پس از بازرسی میدانی، داده‌ها تایید سوپروایزر را طی می‌کنند.</p>
        <div class="space-y-2.5">
          ${[
            {n:'۱',t:'ورود داده توسط تیم اجرایی',done:true},
            {n:'۲',t:'استخراج مدارک گمرکی و مالی',done:true},
            {n:'۳',t:'تایید سوپروایزر و بخش و مدیر',done:false},
            {n:'۴',t:'تزریق مستقیم به دیتابیس',done:false},
          ].map(s=>`
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${s.done?'bg-indigo-500 text-white':'bg-slate-700 text-slate-400'}">${s.n}</div>
              <span class="text-xs ${s.done?'text-white':'text-slate-500'}">${s.t}</span>
              ${s.done?'<svg class="w-3 h-3 text-emerald-400 mr-auto shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>':''}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function refreshKPI(card) {
  if (card.classList.contains('pointer-events-none')) return;
  card.classList.add('pointer-events-none');
  const valEl = card.querySelector('.kpi-val');
  const subEl = card.querySelector('.kpi-sub');
  if(valEl) valEl.classList.add('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded');
  if(subEl) subEl.classList.add('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded');
  setTimeout(() => {
    if(valEl) valEl.classList.remove('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded');
    if(subEl) subEl.classList.remove('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded');
    card.classList.remove('pointer-events-none');
  }, 1000);
}

function refreshProgress(card) {
  if (card.classList.contains('pointer-events-none')) return;
  card.classList.add('pointer-events-none');
  const values = card.querySelectorAll('.progress-val');
  const bars = card.querySelectorAll('.progress-bar');
  values.forEach(el => el.classList.add('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded'));
  bars.forEach(bar => {
    bar.setAttribute('data-original-width', bar.style.width); 
    bar.style.width = '0%';
  });
  setTimeout(() => {
    values.forEach(el => el.classList.remove('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded'));
    bars.forEach(bar => { bar.style.width = bar.getAttribute('data-original-width'); });
    card.classList.remove('pointer-events-none');
  }, 1000);
}

// ====================================
// ====== VIEW: PROJECTS (WAREHOUSES) ======
// ====================================
function getProjects() {
  return `
  <div class="space-y-5">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h3 class="font-black text-slate-800 text-base">لیست انبارها (پروژه‌ها)</h3>
        <p class="text-xs text-slate-400 mt-0.5">${appState.projects.length} محیط کارگاهی انبارگردانی فعال</p>
      </div>
      
      <div class="flex flex-wrap items-center gap-2.5">
        <div class="relative">
          <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <input type="text" placeholder="جستجوی انبار یا لوکیشن..." class="w-full sm:w-56 pr-9 pl-4 py-2 rounded-xl text-xs bg-white border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/20 transition-all text-slate-700">
        </div>
        
        <select class="px-3 py-2 rounded-xl text-xs bg-white border border-slate-200 focus:outline-none focus:border-indigo-400 text-slate-600 transition-all cursor-pointer appearance-none">
          <option value="all">همه وضعیت‌ها</option>
          <option value="active">جاری</option>
          <option value="frozen">فریز شده</option>
          <option value="setup">تنظیم شده</option>
        </select>

        <button onclick="addProjectModal()" class="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white transition-all shadow-md hover:shadow-lg active:scale-95" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          انبار جدید
        </button>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div class="flex-1">
          <h4 class="font-bold text-slate-800 text-sm">بارگذاری فایل اکسل کالاهای اولیه</h4>
          <p class="text-xs text-slate-400 mt-1">از طریق بارگذاری الگوی اکسل مشخص شده، رکوردهای پایه انبار انتخابی را تزریق کنید.</p>
        </div>
        <div class="flex items-center gap-3">
          <a href="#" onclick="event.preventDefault(); downloadSampleTemplate()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 border border-slate-200 shadow-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            دانلود قالب نمونه
          </a>
          <button onclick="switchTab('docs')" class="px-4 py-2 rounded-xl text-xs font-bold text-white transition-all shadow-md" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">
            بارگذاری فایل اکسل
          </button>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      ${appState.projects.map((p, i) => {
        const isDeleted = p.status === 'حذف شده';
        const isFrozen = p.status === 'فریز شده' || p.status === 'منجمد';
        
        return `
        <div class="bg-white rounded-2xl border ${p.id === appState.activeWarehouseId ? 'border-2 ring-2 ring-offset-2' : 'border-slate-200'} ${isDeleted ? 'opacity-60 grayscale-[40%]' : ''} shadow-sm p-5 flex flex-col relative transition-all" style="--tw-ring-color: ${p.color}; border-color: ${p.id === appState.activeWarehouseId ? p.color : ''}">
          
          ${isFrozen ? `
            <div class="absolute inset-0 bg-slate-100/40 rounded-2xl pointer-events-none border-2 border-dashed border-amber-400 z-10 flex items-center justify-center">
              <div class="bg-amber-500 text-white font-bold text-[11px] px-3 py-1 rounded-full shadow-md transform rotate-3">انبار فریز شده - ثبت شمارش جدید متوقف است</div>
            </div>
          ` : ''}

          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="flex items-center gap-3 min-w-0 cursor-pointer" onclick="handleWarehouseSwitch('${p.id}')">
              <div class="w-11 h-11 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0 shadow-sm" style="background:${isDeleted ? '#cbd5e1' : p.color}">${p.id.slice(-2)}</div>
              <div class="min-w-0">
                <p class="font-black text-slate-800 text-sm leading-tight truncate">${p.name}</p>
                <p class="text-[10px] text-slate-400 mt-1 truncate">${p.location} · مدیر: ${p.manager}</p>
              </div>
            </div>
            <div class="flex flex-col items-end gap-1.5 shrink-0">
              ${statusBadge(p.status)}
              <span class="text-[9px] text-slate-400 font-medium">بروزرسانی: فعال</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 mb-4 text-xs">
            <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <p class="text-slate-400 text-[10px] font-medium">کل اقلام سیستمی</p>
              <p class="font-black text-slate-800 text-base mt-0.5 w-max">${p.records.toLocaleString()}</p>
            </div>
            <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <p class="text-slate-400 text-[10px] font-medium">شمارش شده میدانی</p>
              <p class="font-black mt-0.5 text-base w-max" style="color:${isDeleted ? '#64748b' : p.color}">${p.done.toLocaleString()}</p>
            </div>
          </div>

          ${!isDeleted ? `
          <div class="mb-4">
            <div class="flex justify-between text-[10px] text-slate-400 mb-1.5">
              <span class="font-medium">پیشرفت انبارگردانی فیزیکی</span>
              <span class="font-black" style="color:${p.color}">${p.percent}٪</span>
            </div>
            <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div class="h-full rounded-full" style="width:${p.percent}%;background:${p.color};"></div>
            </div>
          </div>
          ` : `
          <div class="mb-4 p-2 bg-rose-50 rounded-lg text-center border border-rose-100">
            <span class="text-[10px] font-bold text-rose-500">این کارگاه انبارگردانی به طور کامل حذف/بایگانی شده است</span>
          </div>
          `}

          <div class="flex gap-2 pt-3 border-t border-slate-100 mt-auto items-center relative project-action-container">
            ${isDeleted ? `
              <button onclick="restoreWarehouse('${p.id}')" class="flex-1 py-2 text-[11px] font-bold rounded-xl bg-slate-200 text-slate-500 cursor-not-allowed flex items-center justify-center gap-1.5" disabled>
                دسترسی مسدود است
              </button>
            ` : `
              <button onclick="handleWarehouseSwitch('${p.id}'); switchTab('dispatch');" class="flex-1 py-2 text-[11px] font-bold rounded-xl text-white shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5" style="background:linear-gradient(135deg, ${p.color}, #6366f1)">
                ورود و مدیریت رکوردهای کالا
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            `}
            
            <div class="relative">
              <button onclick="toggleWarehouseActions(event, '${p.id}')" class="p-2 text-slate-500 bg-slate-100 hover:bg-slate-200 hover:text-slate-800 rounded-xl transition-colors shrink-0 flex items-center justify-center z-20 relative" title="عملیات مدیریت کارگاه">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              </button>
              
              ${isDeleted ? `
                <div id="wh-dropdown-${p.id}" class="hidden wh-dropdown-menu absolute bottom-full left-0 mb-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 z-[99] py-1 text-right">
                  <button onclick="restoreWarehouse('${p.id}')" class="w-full text-right px-4 py-2.5 text-xs text-emerald-600 hover:bg-emerald-50 flex items-center gap-2 font-bold transition-colors">
                    <span>♻️</span> بازیابی و فعال‌سازی مجدد
                  </button>
                </div>
              ` : `
                <div id="wh-dropdown-${p.id}" class="hidden wh-dropdown-menu absolute bottom-full left-0 mb-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 z-[99] py-1 text-right">
                  <button onclick="openEditWarehouseModal('${p.id}')" class="w-full text-right px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold">
                    <span>✏️</span> ویرایش مشخصات انبار
                  </button>
                  <button onclick="toggleFreezeWarehouse('${p.id}')" class="w-full text-right px-4 py-2 text-xs ${isFrozen ? 'text-emerald-600' : 'text-amber-600'} hover:bg-slate-50 flex items-center gap-2 font-semibold">
                    <span>❄️</span> ${isFrozen ? 'خروج از حالت فریز (فعال)' : 'فریز کردن انبار (توقف شمارش)'}
                  </button>
                  <button onclick="showToast('info','تنظیمات بارکد حرارتی فعال شد')" class="w-full text-right px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold">
                    <span>📦</span> تنظیمات قالب بارکد و لیبل
                  </button>
                  <div class="border-t border-slate-100 my-1"></div>
                  <button onclick="archiveWarehouse('${p.id}')" class="w-full text-right px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-bold">
                    <span>🗑️</span> بایگانی / حذف کارگاه انبار
                  </button>
                </div>
              `}
            </div>

          </div>
        </div>
        `;
      }).join('')}
    </div>
  </div>`;
}

// ------ WAREHOUSE ACTIONS HELPERS ------
function downloadSampleTemplate() {
  const tableSample = `
    <div class="overflow-x-auto mt-2 text-right">
      <table class="w-full text-xs border border-slate-200 text-center">
        <thead>
          <tr class="bg-slate-100 text-slate-700">
            <th class="p-2 border font-bold">A (کد سیستم)</th>
            <th class="p-2 border font-bold">B (MESC)</th>
            <th class="p-2 border font-bold">C (Part No)</th>
            <th class="p-2 border font-bold">D (شرح)</th>
            <th class="p-2 border font-bold">E (دسته‌بندی)</th>
            <th class="p-2 border font-bold">F (موقعیت)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="p-2 border font-mono">REC-1001</td><td class="p-2 border font-mono">12.04.558.11</td><td class="p-2 border font-mono">FS-202X</td><td class="p-2 border text-right">شیر برقی ابزار دقیق</td><td class="p-2 border">تجهیزات دقیق</td><td class="p-2 border">سوله A</td></tr>
        </tbody>
      </table>
    </div>
  `;
  showModal('قالب استاندارد آپلود اکسل', `برای عدم تداخل ستون‌ها، لطفا فایل خود را مطابق چیدمان زیر ذخیره و آپلود نمایید:<br>${tableSample}`, 'info');
}

function toggleWarehouseActions(event, whId) {
  event.stopPropagation();
  const menu = document.getElementById(`wh-dropdown-${whId}`);
  const isOpen = !menu.classList.contains('hidden');
  document.querySelectorAll('.wh-dropdown-menu').forEach(m => m.classList.add('hidden'));
  if (!isOpen) menu.classList.remove('hidden');
}

function toggleFreezeWarehouse(whId) {
  const p = appState.projects.find(proj => proj.id === whId);
  if (p) {
    if (p.status === 'فریز شده' || p.status === 'منجمد') {
      p.status = 'جاری';
      showToast('success', `انبار ${p.name} از حالت انجماد خارج شد و آماده شمارش است.`);
    } else {
      p.status = 'فریز شده';
      showToast('warning', `انبار ${p.name} با موفقیت فریز شد. موجودی‌های فیزیکی قفل شدند.`);
    }
    switchTab('projects');
  }
}

function archiveWarehouse(whId) {
  const p = appState.projects.find(proj => proj.id === whId);
  if (p) {
    p.status = 'حذف شده';
    showToast('error', `انبار ${p.name} بایگانی و از چرخه عملیاتی خارج گردید.`);
    switchTab('projects');
  }
}

function restoreWarehouse(whId) {
  const p = appState.projects.find(proj => proj.id === whId);
  if (p) {
    p.status = 'تنظیم شده';
    showToast('success', `انبار ${p.name} با موفقیت بازیابی شد و مجدداً در چرخه قرار گرفت.`);
    switchTab('projects');
  }
}

function openEditWarehouseModal(whId) {
  const p = appState.projects.find(proj => proj.id === whId);
  if (!p) return;

  const formHTML = `
    <form id="edit-warehouse-form" class="mt-4 text-right" onsubmit="event.preventDefault();">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">کد انبار (Warehouse Code)</label>
          <input type="text" id="edit_wh_code" value="${p.id}" readonly class="w-full px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-500 outline-none">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">نام انبار (Warehouse Name)</label>
          <input type="text" id="edit_wh_name" value="${p.name}" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">لوکیشن پروژه (Location)</label>
          <input type="text" id="edit_wh_loc" value="${p.location}" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">مسئول انبار / انباردار (Manager/Keeper)</label>
          <input type="text" id="edit_wh_manager" value="${p.manager}" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none">
        </div>
      </div>
    </form>
  `;

  showModal(
    `ویرایش مشخصات انبار: ${p.name}`, 
    formHTML, 
    'info',
    `<button onclick="saveWarehouseEdit('${p.id}')" class="px-5 py-2 rounded-xl text-xs font-bold text-white shadow-md transition-all" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">ذخیره تغییرات</button>
     <button onclick="closeModal()" class="px-5 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl">انصراف</button>`,
    'max-w-xl'
  );
}

function saveWarehouseEdit(whId) {
  const p = appState.projects.find(proj => proj.id === whId);
  if (p) {
    p.name = document.getElementById('edit_wh_name').value;
    p.location = document.getElementById('edit_wh_loc').value;
    p.manager = document.getElementById('edit_wh_manager').value;
    showToast('success', 'تغییرات با موفقیت ذخیره شد.');
    closeModal();
    switchTab('projects');
  }
}

// ------ COMPLETE ADD WAREHOUSE MODAL ------
function addProjectModal() {
  const formHTML = `
    <form id="new-warehouse-form" class="mt-4 text-right" onsubmit="event.preventDefault();">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">کد انبار (Warehouse Code)</label>
          <input type="text" id="wh_code" placeholder="مثال: WH-05" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none focus:ring-1 focus:ring-indigo-400/20 placeholder-slate-400">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">نام انبار (Warehouse Name)</label>
          <input type="text" id="wh_name" placeholder="مثال: انبار قطعات یدکی زاگرس" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none focus:ring-1 focus:ring-indigo-400/20 placeholder-slate-400">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">نوع انبار (Warehouse Type)</label>
          <select id="wh_type" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none appearance-none cursor-pointer">
            <option value="raw_materials">مواد اولیه و خام</option>
            <option value="spare_parts">قطعات یدکی ماشین‌آلات</option>
            <option value="finished_goods">محصولات نهایی</option>
            <option value="scrap">ضایعات و اقلام اسقاطی</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">ظرفیت انبار (Capacity)</label>
          <input type="text" id="wh_capacity" placeholder="ظرفیت کل-مساحت" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none focus:ring-1 focus:ring-indigo-400/20 placeholder-slate-400">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">مسئول انبار / انباردار (Manager/Keeper)</label>
          <select id="wh_manager" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none appearance-none cursor-pointer">
            ${appState.users.map(u => `<option value="${u.name}">${u.name} - ${u.role}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">انبار والد (Parent Warehouse)</label>
          <select id="wh_parent" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none appearance-none cursor-pointer">
            <option value="none">-- مستقل (بدون والد) --</option>
            ${appState.projects.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">شرکت متصدی / پیمانکار انبار (Warehouse Operator)</label>
          <select id="wh_company" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none appearance-none cursor-pointer">
            <option value="nioc">شرکت ملی نفت ایران (NIOC)</option>
            <option value="nigc">شرکت ملی گاز ایران (NIGC)</option>
            <option value="pogc">شرکت نفت و گاز پارس (POGC)</option>
            <option value="other">سایر پیمانکاران...</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">شماره تلفن (Phone Number)</label>
          <input type="tel" id="wh_phone" placeholder="077-3123456" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none focus:ring-1 focus:ring-indigo-400/20 text-left placeholder-slate-400" dir="ltr">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">مختصات جغرافیایی (GPS Coordinates)</label>
          <div class="flex gap-2">
            <input type="text" id="wh_gps_lat" placeholder="Lat: 27.56" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none focus:ring-1 focus:ring-indigo-400/20 text-center placeholder-slate-400" dir="ltr">
            <input type="text" id="wh_gps_lng" placeholder="Lng: 52.60" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none focus:ring-1 focus:ring-indigo-400/20 text-center placeholder-slate-400" dir="ltr">
          </div>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">تاریخ ایجاد (Creation Date)</label>
          <input type="date" id="wh_date" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none focus:ring-1 focus:ring-indigo-400/20 text-left font-sans" dir="ltr">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1.5">تعداد کل کالاها (سیستمیک)</label>
          <input type="text" id="wh_total_qty" value="محاسبه خودکار از اکسل" readonly class="w-full px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-400 outline-none cursor-not-allowed">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1.5">تعداد کالاهای شمارش شده (میدانی)</label>
          <input type="text" id="wh_counted_qty" value="0" readonly class="w-full px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-400 outline-none cursor-not-allowed">
        </div>
        <div class="col-span-1 md:col-span-2 flex items-center justify-between p-3.5 bg-indigo-50/50 rounded-xl border border-indigo-100/70">
          <div>
            <p class="text-[11px] font-bold text-slate-700">وضعیت فعالیت انبار (Status)</p>
            <p class="text-[9px] text-slate-500 mt-0.5">در صورت غیرفعال بودن (Inactive)، این انبار در لیست‌ها و گزارشات روزانه نمایش داده نمی‌شود.</p>
          </div>
          <label class="toggle-switch shrink-0">
            <input type="checkbox" id="wh_status" checked>
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="col-span-1 md:col-span-2">
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">آدرس فیزیکی (Address)</label>
          <input type="text" id="wh_address" placeholder="مثال: عسلویه، سایت ۲، منطقه ویژه پارس جنوبی، خیابان پالایشگاه..." class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none placeholder-slate-400">
        </div>
        <div class="col-span-1 md:col-span-2">
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">توضیحات تکمیلی (Description)</label>
          <textarea id="wh_desc" rows="2" placeholder="اطلاعات تکمیلی در مورد شرایط نگهداری، مسیرهای دسترسی و غیره..." class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs text-slate-800 transition-all outline-none resize-none placeholder-slate-400"></textarea>
        </div>
      </div>
    </form>
  `;

  showModal(
    'تعریف انبار / پروژه جدید', 
    formHTML, 
    'info',
    `<button onclick="saveNewWarehouse()" class="px-5 py-2 rounded-xl text-xs font-bold text-white shadow-md transition-all active:scale-95" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">ثبت نهایی انبار</button>
     <button onclick="closeModal()" class="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors">انصراف</button>`,
    'max-w-2xl'
  );
}

function saveNewWarehouse() {
  const code = document.getElementById('wh_code').value.trim();
  const name = document.getElementById('wh_name').value.trim();
  const manager = document.getElementById('wh_manager').value;
  const loc = document.getElementById('wh_address').value.trim();

  if(!code || !name) {
    showToast('error', 'لطفا کد و نام انبار را حتما وارد کنید.');
    return;
  }

  appState.projects.push({
    id: code,
    name: name,
    manager: manager,
    location: loc ? loc.substring(0,15) + '...' : 'عسلویه',
    records: 0,
    done: 0,
    status: 'تنظیم شده',
    percent: 0,
    color: '#6366f1'
  });

  showToast('success', `انبار کارگاهی ${name} با موفقیت در سیستم ثبت گردید.`);
  closeModal();
  switchTab('projects');
}

// =========================================================================
// ====== VIEW: DISPATCH (تخصیص، برچسب‌گذاری و فیلترهای اکسلی با سورت) ======
// =========================================================================
function getDispatch() {
  const activeWh = appState.projects.find(p => p.id === appState.activeWarehouseId) || appState.projects[0];
  const targetWorkers = appState.users.filter(u => u.role === 'انباردار میدانی' || u.role === 'سرپرست اجرا');

  return `
  <div class="space-y-5">
    <div class="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5">
        <div>
          <h3 class="font-black text-slate-800 text-sm">تخصیص پیشرفته و هدایت رکوردها (انبار: ${activeWh.name})</h3>
          <p class="text-[10px] text-slate-400 mt-1">تگ‌گذاری گروهی، فیلتر و سورت‌های شبیه اکسل برای مدیریت دقیق داده‌ها.</p>
        </div>
        <button onclick="executeBatchLabelPrint()" class="px-3 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold shadow-md hover:bg-slate-900 transition-all">
          چاپ لیبل منتخب‌ها
        </button>
      </div>

      <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-wrap lg:flex-nowrap items-center gap-3 relative">
        <div class="flex items-center gap-2 border-l border-slate-200 pl-3 shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-indigo-500"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
          <span class="text-xs font-bold text-slate-700">عملیات گروهی:</span>
        </div>

        <div class="relative tag-dropdown-container w-full lg:w-64">
          <button onclick="toggleTagDropdown()" class="w-full bg-white border border-slate-300 px-3 py-2 rounded-lg text-xs text-right flex justify-between items-center outline-none">
            <span id="tag-dropdown-label" class="text-slate-500 font-medium truncate ml-2">انتخاب تگ‌های رهگیری...</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div id="tag-dropdown-menu" class="hidden absolute top-full right-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-slate-200 z-[60] flex flex-col overflow-hidden">
            <div class="p-2 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
              <input type="text" id="new-tag-input" placeholder="ایجاد تگ جدید..." class="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md outline-none">
              <button onclick="addNewTag()" class="bg-indigo-600 text-white p-1.5 rounded-md hover:bg-indigo-700 transition-colors">+</button>
            </div>
            <div class="p-2 max-h-48 overflow-y-auto" id="tag-checkbox-list"></div>
          </div>
        </div>

        <select id="batch-worker-select" class="w-full lg:w-48 bg-white border border-slate-300 px-3 py-2 rounded-lg text-xs text-slate-700 outline-none appearance-none cursor-pointer">
          <option value="">-- تیم شمارشگر --</option>
          ${targetWorkers.map(w => `<option value="${w.name}">${w.name} (${w.role})</option>`).join('')}
        </select>
        <div class="flex-1"></div>
        <button onclick="executeBatchDispatch()" class="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-indigo-700 transition-colors shrink-0">
          اعمال روی منتخب‌ها
        </button>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
      <div class="p-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 flex-wrap gap-3">
        <div class="flex items-center gap-3">
          <h4 class="font-bold text-slate-700 text-xs">لیست رکوردها</h4>
          <span id="table-record-count" class="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">0 رکورد</span>
        </div>
        <div class="relative col-visibility-container">
          <button onclick="toggleColMenu()" class="flex items-center gap-1.5 bg-white border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h18v18H3z"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>
            انتخاب ستون‌ها
          </button>
          <div id="col-visibility-menu" class="hidden absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-slate-200 z-[60] p-2 max-h-64 overflow-y-auto">
            ${DISPATCH_COLUMNS.map(col => `
              <label class="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded cursor-pointer">
                <input type="checkbox" onchange="toggleColumnVis('${col.key}')" class="rounded text-indigo-600 focus:ring-0" ${appState.dispatchSettings.visibleCols.includes(col.key) ? 'checked' : ''}>
                <span class="text-xs text-slate-700 font-medium">${col.label}</span>
              </label>
            `).join('')}
          </div>
        </div>
      </div>
      <div id="dispatch-table-container" class="overflow-x-auto min-h-[300px]"></div>
    </div>
  </div>`;
}

// ------ DISPATCH TABLE RENDERING & FILTERING & SORT ------
function renderDispatchTable() {
  const container = document.getElementById('dispatch-table-container');
  if (!container) return;

  let displayRecords = appState.records.filter(r => r.project === appState.activeWarehouseId);
  const activeFilters = appState.dispatchSettings.filters;
  
  Object.keys(activeFilters).forEach(colKey => {
    const selectedVals = activeFilters[colKey];
    if (selectedVals && selectedVals.length > 0) {
      displayRecords = displayRecords.filter(r => {
        if (colKey === 'tag' && r.tag) {
           const recordTags = r.tag.split('،').map(t=>t.trim());
           return selectedVals.some(v => recordTags.includes(v));
        }
        return selectedVals.includes(String(r[colKey] || ''));
      });
    }
  });

  const sortState = appState.dispatchSettings.sort;
  if (sortState && sortState.key) {
    displayRecords.sort((a, b) => {
      let valA = a[sortState.key] || '';
      let valB = b[sortState.key] || '';
      if (sortState.key === 'qty') { valA = Number(valA) || 0; valB = Number(valB) || 0; } 
      else { valA = String(valA).toLowerCase(); valB = String(valB).toLowerCase(); }
      if (valA < valB) return sortState.dir === 'asc' ? -1 : 1;
      if (valA > valB) return sortState.dir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  document.getElementById('table-record-count').textContent = `${displayRecords.length} رکورد`;
  const visibleColDefs = DISPATCH_COLUMNS.filter(col => appState.dispatchSettings.visibleCols.includes(col.key));

  let html = `<table class="w-full text-right border-collapse text-xs"><thead><tr class="bg-slate-100 text-[10px] font-bold text-slate-600 border-b-2 border-slate-200">
      <th class="py-2.5 px-3 text-center w-10"><input type="checkbox" class="rounded" onchange="toggleSelectAllRecords(this)"></th>`;

  visibleColDefs.forEach(col => {
    const isFiltered = activeFilters[col.key] && activeFilters[col.key].length > 0;
    const isSorted = sortState && sortState.key === col.key;
    html += `<th class="py-2.5 px-3 whitespace-nowrap"><div class="flex items-center justify-between gap-2 relative filter-dropdown-container">
      <span class="${isSorted ? 'text-indigo-700 font-black' : ''}">${col.label} ${isSorted ? (sortState.dir === 'asc' ? '↓' : '↑') : ''}</span>
      <button onclick="openFilterMenu(event, '${col.key}')" class="p-1 rounded transition-colors ${isFiltered ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:bg-slate-200'}">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="${isFiltered?'currentColor':'none'}" stroke="currentColor" stroke-width="2.5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
      </button></div></th>`;
  });

  html += `</tr></thead><tbody class="divide-y divide-slate-100">`;

  if (displayRecords.length === 0) {
    html += `<tr><td colspan="${visibleColDefs.length + 1}" class="py-10 text-center text-slate-400">هیچ رکوردی یافت نشد.</td></tr>`;
  } else {
    displayRecords.forEach(r => {
      html += `<tr class="hover:bg-indigo-50/30 transition-colors"><td class="py-2.5 px-3 text-center"><input type="checkbox" class="record-checkbox rounded text-indigo-600" value="${r.id}"></td>`;
      visibleColDefs.forEach(col => {
        let val = r[col.key] || '-';
        if (col.key === 'tag' && r.tag) val = r.tag.split('،').map(t => `<span class="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded text-[9px] font-bold ml-1">${t.trim()}</span>`).join('');
        if (col.key === 'status') val = `<span class="text-[10px] px-1.5 py-0.5 rounded-full ${r.status==='تکمیل شده'?'bg-emerald-100 text-emerald-700':r.status==='در حال شمارش'?'bg-amber-100 text-amber-700':'bg-slate-100 text-slate-600'} font-bold">${r.status}</span>`;
        if (col.key === 'id') val = `<span class="font-mono text-slate-500">${val}</span>`;
        if (col.key === 'mesc') val = `<span class="font-mono font-bold text-indigo-600">${val}</span>`;
        html += `<td class="py-2.5 px-3 font-medium text-slate-700 max-w-[200px] truncate" title="${r[col.key]||''}">${val}</td>`;
      });
      html += `</tr>`;
    });
  }

  html += `</tbody></table>`;
  container.innerHTML = html;
  renderTagDropdownList();
}

function openFilterMenu(event, colKey) {
  event.stopPropagation();
  document.querySelectorAll('.filter-menu').forEach(el => el.remove());

  const allRecords = appState.records.filter(r => r.project === appState.activeWarehouseId);
  let uniqueVals = new Set();
  allRecords.forEach(r => {
    let val = r[colKey];
    if (val) { if (colKey === 'tag') val.split('،').forEach(t => uniqueVals.add(t.trim())); else uniqueVals.add(String(val)); } 
    else uniqueVals.add('-');
  });
  
  const sortedVals = Array.from(uniqueVals).sort();
  const activeVals = appState.dispatchSettings.filters[colKey] || [];
  const currentSort = appState.dispatchSettings.sort || {};

  const isActiveAsc = currentSort.key === colKey && currentSort.dir === 'asc';
  const isActiveDesc = currentSort.key === colKey && currentSort.dir === 'desc';

  const menuHtml = `
    <div class="filter-menu absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-200 z-[70] flex flex-col text-right font-vazir" style="animation: dropIn 0.2s ease forwards; transform-origin: top right;">
      <div class="p-2 border-b border-slate-100 bg-slate-50 flex flex-col gap-1">
        <button onclick="applySort('${colKey}', 'asc')" class="flex items-center gap-2 px-2 py-1.5 hover:bg-slate-200 rounded text-xs transition-colors w-full ${isActiveAsc ? 'bg-indigo-100 font-bold text-indigo-700' : 'text-slate-600'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 15l4-4 4 4M7 11v10M21 4v16M15 4h6M15 8h6"/></svg>
          مرتب‌سازی صعودی (A تا Z)
        </button>
        <button onclick="applySort('${colKey}', 'desc')" class="flex items-center gap-2 px-2 py-1.5 hover:bg-slate-200 rounded text-xs transition-colors w-full ${isActiveDesc ? 'bg-indigo-100 font-bold text-indigo-700' : 'text-slate-600'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l4 4 4-4M7 13V3M21 4v16M15 4h6M15 8h6"/></svg>
          مرتب‌سازی نزولی (Z تا A)
        </button>
      </div>
      <div class="p-2 border-b border-slate-100">
        <input type="text" placeholder="جستجو در مقادیر..." onkeyup="searchFilterItems(this)" class="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md outline-none bg-slate-50">
      </div>
      <div class="max-h-48 overflow-y-auto p-2 space-y-1">
        ${sortedVals.map(val => `<label class="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded cursor-pointer filter-item"><input type="checkbox" value="${val}" class="filter-checkbox rounded text-indigo-600 focus:ring-0" ${activeVals.includes(val) ? 'checked' : ''}><span class="text-xs text-slate-700 truncate">${val}</span></label>`).join('')}
      </div>
      <div class="p-2 border-t border-slate-100 bg-slate-50 flex gap-2">
        <button onclick="applyFilter('${colKey}', this)" class="flex-1 bg-indigo-600 text-white py-1.5 rounded-md text-[10px] font-bold hover:bg-indigo-700">اعمال فیلتر</button>
        <button onclick="clearFilter('${colKey}')" class="flex-1 bg-white border border-slate-300 text-slate-600 py-1.5 rounded-md text-[10px] font-bold hover:bg-slate-100">حذف فیلتر</button>
      </div>
    </div>`;
  event.currentTarget.parentElement.insertAdjacentHTML('beforeend', menuHtml);
}

function applySort(colKey, dir) {
  appState.dispatchSettings.sort = { key: colKey, dir: dir };
  document.querySelectorAll('.filter-menu').forEach(el => el.remove());
  renderDispatchTable();
}

function searchFilterItems(inputEl) {
  const q = inputEl.value.toLowerCase();
  inputEl.closest('.filter-menu').querySelectorAll('.filter-item').forEach(item => { item.style.display = item.textContent.toLowerCase().includes(q) ? 'flex' : 'none'; });
}

function applyFilter(colKey, btnEl) {
  const vals = Array.from(btnEl.closest('.filter-menu').querySelectorAll('.filter-checkbox:checked')).map(cb => cb.value);
  if (vals.length > 0) appState.dispatchSettings.filters[colKey] = vals; else delete appState.dispatchSettings.filters[colKey];
  document.querySelectorAll('.filter-menu').forEach(el => el.remove());
  renderDispatchTable();
}

function clearFilter(colKey) { delete appState.dispatchSettings.filters[colKey]; document.querySelectorAll('.filter-menu').forEach(el => el.remove()); renderDispatchTable(); }
function toggleColMenu() { document.getElementById('col-visibility-menu')?.classList.toggle('hidden'); }
function toggleColumnVis(colKey) {
  const cols = appState.dispatchSettings.visibleCols;
  const i = cols.indexOf(colKey);
  if (i > -1) { if (cols.length > 2) cols.splice(i, 1); else showToast('warning', 'حداقل دو ستون باید نمایش داده شود.'); } else cols.push(colKey);
  renderDispatchTable();
}

function toggleTagDropdown() { document.getElementById('tag-dropdown-menu')?.classList.toggle('hidden'); }

// منطق جدید استخراج تگ‌ها بر اساس انبار فعال (فقط تگ‌های انبار جاری)
function renderTagDropdownList() {
  const container = document.getElementById('tag-checkbox-list');
  if(!container) return;
  
  let currentWhTags = new Set();
  
  // ۱. پیدا کردن تگ‌های رکوردهای انبار جاری
  appState.records.filter(r => r.project === appState.activeWarehouseId).forEach(r => {
    if (r.tag) r.tag.split('،').forEach(t => currentWhTags.add(t.trim()));
  });

  // ۲. پیدا کردن تگ‌هایی که اخیرا کاربر تو همین نشست (Session) ساخته ولی هنوز به رکوردی اختصاص نداده
  if (!appState.dispatchSettings.sessionTags) appState.dispatchSettings.sessionTags = {};
  if (!appState.dispatchSettings.sessionTags[appState.activeWarehouseId]) appState.dispatchSettings.sessionTags[appState.activeWarehouseId] = [];
  appState.dispatchSettings.sessionTags[appState.activeWarehouseId].forEach(t => currentWhTags.add(t));

  container.innerHTML = Array.from(currentWhTags).map((tag, idx) => `<label class="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded cursor-pointer"><input type="checkbox" value="${tag}" class="batch-tag-checkbox rounded text-indigo-600 focus:ring-0" onchange="updateTagLabel()"><span class="text-xs text-slate-700 font-medium">${tag}</span></label>`).join('');
}

function updateTagLabel() {
  const checked = document.querySelectorAll('.batch-tag-checkbox:checked');
  const label = document.getElementById('tag-dropdown-label');
  if(checked.length === 0){ label.textContent = 'انتخاب تگ‌های رهگیری...'; label.classList.remove('text-indigo-700','font-bold'); }
  else { label.textContent = Array.from(checked).map(cb => cb.value).join('، '); label.classList.add('text-indigo-700','font-bold'); }
}

function addNewTag() {
  const val = document.getElementById('new-tag-input').value.trim();
  if (val) { 
    if (!appState.dispatchSettings.sessionTags) appState.dispatchSettings.sessionTags = {};
    if (!appState.dispatchSettings.sessionTags[appState.activeWarehouseId]) appState.dispatchSettings.sessionTags[appState.activeWarehouseId] = [];
    
    if(!appState.dispatchSettings.sessionTags[appState.activeWarehouseId].includes(val)) {
        appState.dispatchSettings.sessionTags[appState.activeWarehouseId].push(val);
        renderDispatchTable(); 
        showToast('success', 'تگ جدید برای این انبار ایجاد شد'); 
    }
    document.getElementById('new-tag-input').value = '';
  }
}

function toggleSelectAllRecords(source) { document.querySelectorAll('.record-checkbox').forEach(cb => cb.checked = source.checked); }

function executeBatchDispatch() {
  const cbs = document.querySelectorAll('.record-checkbox:checked');
  if (cbs.length === 0) return showToast('warning', 'حداقل یک رکورد را انتخاب کنید.');
  const tags = Array.from(document.querySelectorAll('.batch-tag-checkbox:checked')).map(cb => cb.value).join('، ');
  const worker = document.getElementById('batch-worker-select').value;
  if (!tags && !worker) return showToast('warning', 'لطفاً تگ یا تیم شمارشگر را انتخاب کنید.');
  
  cbs.forEach(cb => {
    const rec = appState.records.find(r => r.id === cb.value);
    if (rec) { if (tags) rec.tag = tags; if (worker) { rec.assignee = worker; rec.status = 'در حال شمارش'; } }
  });
  document.getElementById('tag-dropdown-menu').classList.add('hidden');
  updateTagLabel();
  showToast('success', `${cbs.length} رکورد با موفقیت ارجاع/برچسب‌گذاری شد.`);
  renderDispatchTable();
}

function executeBatchLabelPrint() { showModal('چاپ گروهی لیبل', 'لیبل رکوردهای انتخاب شده با موفقیت به صف چاپگر حرارتی ارسال شد.', 'success'); }

// =========================================================================
// ====== VIEW: IMPORT RECORDS (بارگذاری و تزریق رکوردها) ======
// =========================================================================
function getDocs() {
  return `
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
    <div class="lg:col-span-2 space-y-5">
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
        <h3 class="font-black text-slate-800 text-base mb-6">آپلود و تزریق رکوردهای انبار</h3>
        
        <div id="drag-zone" class="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/50 transition-all group" onclick="showToast('info','در حال باز کردن پنجره انتخاب فایل...')">
          <div class="flex flex-col items-center gap-4">
            <div class="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:scale-110 group-hover:text-indigo-600 transition-all">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 12 15 15"/></svg>
            </div>
            <div>
              <p class="text-sm font-bold text-slate-700">فایل اکسل یا Access را اینجا رها کنید</p>
              <p class="text-[11px] text-slate-400 mt-1.5">یا روی این ناحیه کلیک کنید · فرمت‌های مجاز: xlsx, csv, accdb.</p>
            </div>
            <span class="text-xs bg-indigo-50 text-indigo-600 border border-indigo-200 px-5 py-1.5 rounded-full font-bold shadow-sm">انتخاب فایل</span>
          </div>
        </div>

        <div class="mt-8">
          <p class="text-xs font-bold text-slate-700 mb-4">رفتار در صورت تداخل رکوردها (Conflict Control)</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label class="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl cursor-pointer hover:border-indigo-300 transition-colors">
              <input type="radio" name="conflict" value="ignore" checked class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
              <span class="text-xs font-semibold text-slate-700">نادیده گرفتن رکوردهای تکراری</span>
            </label>
            <label class="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl cursor-pointer hover:border-indigo-300 transition-colors">
              <input type="radio" name="conflict" value="replace" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
              <span class="text-xs font-semibold text-slate-700">جایگزینی مقادیر قدیمی با جدید</span>
            </label>
            <label class="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl cursor-pointer hover:border-indigo-300 transition-colors">
              <input type="radio" name="conflict" value="ask" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
              <span class="text-xs font-semibold text-slate-700">سوال از کاربر برای هر مورد</span>
            </label>
            <label class="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl cursor-pointer hover:border-indigo-300 transition-colors">
              <input type="radio" name="conflict" value="log" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
              <span class="text-xs font-semibold text-slate-700">ثبت تداخل در لاگ و ادامه</span>
            </label>
          </div>
        </div>

        <button onclick="showModal('فرآیند تزریق کامل شد','رکوردهای جدید با موفقیت به دیتابیس تزریق شدند. می‌توانید جزئیات را در پنل لاگ مشاهده کنید.','success')" class="w-full mt-6 py-4 rounded-xl text-sm font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98]" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
          شروع فرآیند پردازش و تزریق به دیتابیس
        </button>
      </div>

      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
        <h4 class="font-bold text-slate-800 text-sm mb-5">فیلدهای قابل شناسایی از فایل اکسل</h4>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
          ${['کد سیستم (ID)','کد کالا (MESC)','شماره فنی (Part No)','شرح کالا (Description)','دسته‌بندی (Category)','موقعیت فیزیکی (Location)','تعداد اولیه (Qty)','واحد (Unit)','وضعیت (Condition)'].map(f=>`
            <div class="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-[11px] font-semibold text-slate-600">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              ${f}
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="lg:col-span-1">
      <div class="bg-slate-900 rounded-3xl p-6 shadow-xl flex flex-col h-full border border-slate-800 min-h-[450px]">
        <div class="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/80">
          <h4 class="font-black text-white text-sm">لاگ فرآیند آخرین تزریق</h4>
          <button onclick="showToast('success','لاگ فرآیند تزریق با فرمت Excel دانلود شد')" class="text-[11px] font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
            دانلود لاگ
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
        </div>
        
        <div class="flex-1 space-y-3 font-mono text-[11px] leading-relaxed overflow-y-auto pr-2 text-slate-300" style="scrollbar-width: thin; scrollbar-color: #334155 transparent;">
          <p class="text-slate-500">>> شروع فرآیند تزریق دیتابیس...</p>
          <p class="text-slate-400">>> فایل: <span class="text-slate-300">Shiraz_Records_Oct.xlsx</span></p>
          <p class="text-emerald-400">[OK] رکورد REC-1001: اطلاعات با موفقیت تزریق شد.</p>
          <p class="text-emerald-400">[OK] رکورد REC-1002: اطلاعات با موفقیت تزریق شد.</p>
          <p class="text-amber-400">[WARN] رکورد REC-4005: از قبل داده داشت، طبق قانون نادیده گرفته شد.</p>
          <p class="text-emerald-400">[OK] رکورد REC-2010: اطلاعات با موفقیت تزریق شد.</p>
          <p class="text-rose-400">[ERR] رکورد خط 15: فرمت کد MESC تطابق ندارد - رکورد رد شد.</p>
          <p class="text-emerald-400">[OK] اطلاعات کامل ثبت شد.</p>
          <p class="text-slate-500">>> فرآیند پایان یافت.</p>
        </div>
        
        <div class="mt-6 pt-5 border-t border-slate-800 grid grid-cols-3 gap-3 text-center shrink-0">
          <div class="bg-slate-800/40 rounded-xl p-2.5">
            <p class="text-base font-black text-rose-500">1</p>
            <p class="text-[10px] font-bold text-slate-400 mt-1">خطا</p>
          </div>
          <div class="bg-slate-800/40 rounded-xl p-2.5">
            <p class="text-base font-black text-amber-500">1</p>
            <p class="text-[10px] font-bold text-slate-400 mt-1">تداخل</p>
          </div>
          <div class="bg-slate-800/40 rounded-xl p-2.5">
            <p class="text-base font-black text-emerald-500">4</p>
            <p class="text-[10px] font-bold text-slate-400 mt-1">موفق</p>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

// =========================================================================
// ====== VIEW: USERS (مدیریت کاربران و تعریف نقش‌ها) ======
// =========================================================================
// =========================================================================
// ====== VIEW: USERS & ROLES (مدیریت کاربران و ساختار سازمانی) ======
// =========================================================================
function getUsers() {
  // به محض لود شدن، تب کاربران را رندر می‌کنیم (با یک تاخیر بسیار کوچک برای لود شدن DOM)
  setTimeout(() => renderUsersTabContent('users'), 50);

  return `
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div>
        <h3 class="font-black text-slate-800 text-base">مدیریت کاربران و ساختار سازمانی</h3>
        <p class="text-[11px] text-slate-400 mt-1">مدیریت پرسنل، تعریف نقش‌های سیستمی و تخصیص سطح دسترسی به انبارها</p>
      </div>
      <div class="flex gap-2">
        <button onclick="openRoleModal()" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-all flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          تعریف نقش جدید
        </button>
        <button onclick="openUserModal()" class="px-4 py-2.5 rounded-xl text-xs font-bold text-white shadow-md active:scale-95 transition-transform flex items-center gap-2" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          ثبت پرسنل جدید
        </button>
      </div>
    </div>

    <div class="flex gap-6 border-b border-slate-200 px-2">
      <button id="tab-btn-users" onclick="renderUsersTabContent('users')" class="pb-3 text-xs font-black text-indigo-600 border-b-2 border-indigo-600 transition-all">لیست پرسنل سیستم</button>
      <button id="tab-btn-roles" onclick="renderUsersTabContent('roles')" class="pb-3 text-xs font-bold text-slate-400 hover:text-slate-700 border-b-2 border-transparent transition-all">چارت سازمانی و نقش‌ها</button>
    </div>

    <div id="users-tab-container" class="fade-in min-h-[400px]"></div>
  </div>`;
}

// ------ رندر محتوای تب‌ها (کاربران یا نقش‌ها) ------
function renderUsersTabContent(tab) {
  // آپدیت ظاهر دکمه‌های تب
  document.getElementById('tab-btn-users').className = tab === 'users' ? 'pb-3 text-xs font-black text-indigo-600 border-b-2 border-indigo-600 transition-all' : 'pb-3 text-xs font-bold text-slate-400 hover:text-slate-700 border-b-2 border-transparent transition-all';
  document.getElementById('tab-btn-roles').className = tab === 'roles' ? 'pb-3 text-xs font-black text-indigo-600 border-b-2 border-indigo-600 transition-all' : 'pb-3 text-xs font-bold text-slate-400 hover:text-slate-700 border-b-2 border-transparent transition-all';

  const container = document.getElementById('users-tab-container');
  
  if (tab === 'users') {
    // ---- تب کاربران ----
    let html = `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">`;
    appState.users.forEach(u => {
      const role = appState.roles.find(r => r.id === u.roleId) || {title: 'نامشخص', color: '#94a3b8'};
      const isSuspended = u.status === 'suspended';
      const whBadges = u.projects.slice(0,2).map(pid => `<span class="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-[9px] font-bold border border-slate-200">${appState.projects.find(p=>p.id===pid)?.name || pid}</span>`).join('');
      const plusWh = u.projects.length > 2 ? `<span class="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-[9px] font-bold border border-slate-200">+${u.projects.length - 2}</span>` : '';

      html += `
        <div class="bg-white rounded-2xl border ${isSuspended ? 'border-rose-100 opacity-75 grayscale-[20%]' : 'border-slate-200'} shadow-sm p-4 relative group transition-all hover:shadow-md">
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg text-white shadow-sm shrink-0" style="background:${isSuspended ? '#cbd5e1' : role.color}">${u.avatar}</div>
              <div>
                <h4 class="font-black text-slate-800 text-sm ${isSuspended ? 'line-through text-slate-500' : ''}">${u.firstName} ${u.lastName}</h4>
                <p class="text-[10px] font-mono text-slate-400 mt-0.5">کد پرسنلی: <span class="font-bold text-slate-600">${u.username}</span></p>
              </div>
            </div>
            
            <div class="relative action-dropdown">
              <button onclick="toggleActionMenu(event, 'usr-menu-${u.id}')" class="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
              </button>
              <div id="usr-menu-${u.id}" class="hidden absolute left-0 top-full mt-1 w-40 bg-white rounded-xl shadow-xl border border-slate-100 z-50 py-1 text-right">
                <button onclick="openUserModal('${u.id}')" class="w-full text-right px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><span>✏️</span> ویرایش پروفایل</button>
                <button onclick="resetPassword('${u.id}')" class="w-full text-right px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><span>🔑</span> ریست رمز عبور</button>
                <div class="border-t border-slate-100 my-1"></div>
                ${isSuspended 
                  ? `<button onclick="toggleUserStatus('${u.id}')" class="w-full text-right px-3 py-2 text-xs text-emerald-600 hover:bg-emerald-50 font-bold flex items-center gap-2"><span>✅</span> فعال‌سازی مجدد</button>`
                  : `<button onclick="toggleUserStatus('${u.id}')" class="w-full text-right px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 font-bold flex items-center gap-2"><span>⛔</span> تعلیق / مسدودسازی</button>`
                }
              </div>
            </div>
          </div>
          
          <div class="space-y-2 mt-4">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-400 text-[10px]">نقش سیستمی:</span>
              <span class="px-2 py-0.5 rounded-md font-bold text-[10px]" style="background:${role.color}15; color:${role.color}">${role.title}</span>
            </div>
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-400 text-[10px]">دسترسی انبارها:</span>
              <div class="flex gap-1 flex-wrap justify-end">${u.projects.length === 0 ? '<span class="text-[9px] text-rose-400">بدون دسترسی</span>' : whBadges + plusWh}</div>
            </div>
            <div class="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
              <span class="text-slate-400 text-[10px]">شماره تماس:</span>
              <span class="font-mono text-[10px] text-slate-600">${u.phone || '-'}</span>
            </div>
          </div>
        </div>`;
    });
    html += `</div>`;
    container.innerHTML = html;

  } else {
    // ---- تب نقش‌ها و ساختار درختی ----
    let treeHtml = `<div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 overflow-hidden">
        <h4 class="font-bold text-slate-800 text-sm mb-6 flex items-center gap-2"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> درختواره سلسله‌مراتب سیستم</h4>
        <div class="relative">
          <div class="absolute right-6 top-4 bottom-8 w-0.5 bg-slate-100 z-0"></div> ${buildRoleTreeHTML(null, 0)}
        </div>
      </div>`;
    container.innerHTML = treeHtml;
  }
}

// تابع بازگشتی برای ساخت درختواره نقش‌ها
function buildRoleTreeHTML(parentId, depth) {
  const children = appState.roles.filter(r => r.parentId === parentId);
  let html = '';
  children.forEach((role, index) => {
    const hasChildren = appState.roles.some(r => r.parentId === role.id);
    const usersCount = appState.users.filter(u => u.roleId === role.id).length;
    
    html += `
      <div class="relative z-10 flex items-start gap-4 mb-4" style="margin-right: ${depth * 2.5}rem">
        ${depth > 0 ? `<div class="absolute right-[-1.25rem] top-6 w-5 h-0.5 bg-slate-200"></div>` : ''}
        
        <div class="bg-white border border-slate-200 p-3 rounded-2xl shadow-sm flex-1 flex justify-between items-center group hover:border-indigo-400 transition-colors cursor-default">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style="background:${role.color}">
               ${depth === 0 ? '👑' : '🛡️'}
            </div>
            <div>
              <p class="text-sm font-black text-slate-800">${role.title}</p>
              <div class="flex items-center gap-2 mt-0.5 text-[10px]">
                <span class="text-slate-400 font-mono">ID: ${role.id}</span>
                <span class="text-slate-300">|</span>
                <span class="text-indigo-600 font-bold">${usersCount} پرسنل در این نقش</span>
              </div>
            </div>
          </div>
          
          <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onclick="openRoleModal('${role.id}')" class="p-2 bg-slate-50 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 rounded-lg transition-colors" title="ویرایش نقش">✏️</button>
            <button onclick="deleteRole('${role.id}')" class="p-2 bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-lg transition-colors" title="حذف نقش">🗑️</button>
          </div>
        </div>
      </div>
    `;
    if (hasChildren) {
      html += buildRoleTreeHTML(role.id, depth + 1);
    }
  });
  return html;
}

// ------ EVENT DELEGATION FOR DROPDOWNS ------
function toggleActionMenu(event, menuId) {
  event.stopPropagation();
  const menu = document.getElementById(menuId);
  const isHidden = menu.classList.contains('hidden');
  // بستن همه منوها
  document.querySelectorAll('.action-dropdown > div').forEach(el => el.classList.add('hidden'));
  if (isHidden) menu.classList.remove('hidden');
}
// بستن کلیک بیرون منوها
document.addEventListener('click', () => {
  document.querySelectorAll('.action-dropdown > div').forEach(el => el.classList.add('hidden'));
});

// =========================================================================
// ====== CRUD OPERATIONS & MODALS (USERS & ROLES) ======
// =========================================================================

// --- مدیریت نقش‌ها ---
function openRoleModal(roleId = null) {
  const isEdit = !!roleId;
  const role = isEdit ? appState.roles.find(r => r.id === roleId) : { title: '', parentId: 'none', color: '#6366f1' };
  
  // ساخت لیست انتخاب والد (نقش خودش و بچه‌هایش نباید قابل انتخاب به عنوان والد باشند، اما برای سادگی فعلا فقط خودش رو فیلتر می‌کنیم)
  const parentOptions = appState.roles
    .filter(r => r.id !== roleId) 
    .map(r => `<option value="${r.id}" ${role.parentId === r.id ? 'selected' : ''}>${r.title}</option>`).join('');

  const formHTML = `
    <form id="role-form" class="mt-4 text-right" onsubmit="event.preventDefault();">
      <div class="space-y-4">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">عنوان نقش سازمانی (Role Title)</label>
          <input type="text" id="role_title" value="${role.title}" placeholder="مثال: کارشناس ایمنی (HSE)" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs outline-none">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">گزارش می‌دهد به (نقش مافوق / Parent Role)</label>
          <select id="role_parent" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs outline-none appearance-none cursor-pointer">
            <option value="none">-- بالاترین سطح (بدون مافوق) --</option>
            ${parentOptions}
          </select>
          <p class="text-[9px] text-slate-400 mt-1">با تعیین مافوق، ساختار درختی و دسترسی‌های وظایف شکل می‌گیرد.</p>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">رنگ سازمانی نقش (Color Code)</label>
          <div class="flex items-center gap-3">
             <input type="color" id="role_color" value="${role.color}" class="w-10 h-10 rounded cursor-pointer border-0 bg-transparent p-0">
             <span class="text-xs text-slate-500 font-mono">رنگ نمایش در چارت و کارت‌های کاربری</span>
          </div>
        </div>
      </div>
    </form>
  `;

  showModal(
    isEdit ? `ویرایش نقش: ${role.title}` : 'تعریف نقش سازمانی جدید', 
    formHTML, 'info',
    `<button onclick="saveRole('${roleId || ''}')" class="px-5 py-2 rounded-xl text-xs font-bold text-white shadow-md active:scale-95 transition-all" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">${isEdit ? 'ذخیره تغییرات' : 'ایجاد نقش'}</button>
     <button onclick="closeModal()" class="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors">انصراف</button>`
  );
}

function saveRole(roleId) {
  const title = document.getElementById('role_title').value.trim();
  const parentId = document.getElementById('role_parent').value === 'none' ? null : document.getElementById('role_parent').value;
  const color = document.getElementById('role_color').value;

  if(!title) return showToast('error', 'عنوان نقش الزامی است.');

  if (roleId) {
    // ویرایش
    const r = appState.roles.find(x => x.id === roleId);
    r.title = title; r.parentId = parentId; r.color = color;
    showToast('success', 'نقش با موفقیت بروزرسانی شد.');
  } else {
    // ایجاد جدید
    const newId = 'R' + (appState.roles.length + 10);
    appState.roles.push({ id: newId, title, parentId, color });
    showToast('success', 'نقش جدید به چارت سازمانی اضافه شد.');
  }
  closeModal();
  renderUsersTabContent('roles'); // بروزرسانی درخت
}

function deleteRole(roleId) {
  // بررسی اینکه آیا کاربری در این نقش هست؟
  const usersInRole = appState.users.filter(u => u.roleId === roleId).length;
  if (usersInRole > 0) {
    return showToast('error', `نمی‌توانید این نقش را حذف کنید. ابتدا نقش ${usersInRole} کاربر متصل به آن را تغییر دهید.`);
  }
  // بررسی اینکه آیا فرزندی دارد؟
  const children = appState.roles.filter(r => r.parentId === roleId).length;
  if (children > 0) {
    return showToast('error', `این نقش دارای زیرمجموعه در چارت است. ابتدا نقش‌های زیرمجموعه را ویرایش کنید.`);
  }

  appState.roles = appState.roles.filter(r => r.id !== roleId);
  showToast('success', 'نقش از ساختار سازمانی حذف شد.');
  renderUsersTabContent('roles');
}

// --- مدیریت پرسنل ---
function openUserModal(userId = null) {
  const isEdit = !!userId;
  const user = isEdit ? appState.users.find(u => u.id === userId) : { firstName:'', lastName:'', nationalCode:'', username:'', phone:'', address:'', roleId: appState.roles[0]?.id, projects:[] };

  const roleOptions = appState.roles.map(r => `<option value="${r.id}" ${user.roleId === r.id ? 'selected' : ''}>${r.title}</option>`).join('');
  const projCheckboxes = appState.projects.map(p => `
      <label class="flex items-center gap-2 cursor-pointer hover:bg-indigo-50 p-2 rounded-lg transition-colors border border-transparent hover:border-indigo-100">
        <input type="checkbox" value="${p.id}" class="usr-proj-checkbox rounded text-indigo-600 focus:ring-0" ${user.projects.includes(p.id) ? 'checked' : ''}>
        <span class="text-[11px] text-slate-700 font-bold truncate" title="${p.name}">${p.name}</span>
      </label>
  `).join('');

  const formHTML = `
    <form id="user-form" class="mt-2 text-right" onsubmit="event.preventDefault();">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">نام (First Name)</label>
          <input type="text" id="usr_fn" value="${user.firstName}" placeholder="مثال: علی" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs outline-none">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">نام خانوادگی (Last Name)</label>
          <input type="text" id="usr_ln" value="${user.lastName}" placeholder="مثال: حسینی" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs outline-none">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">کد ملی (National Code)</label>
          <input type="text" id="usr_nc" value="${user.nationalCode}" placeholder="۱۰ رقمی" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs outline-none text-left" dir="ltr">
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">کد پرسنلی / نام کاربری (Username)</label>
          <input type="text" id="usr_un" value="${user.username}" placeholder="شناسه ورود" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs outline-none text-left font-mono font-bold text-indigo-700" dir="ltr" ${isEdit?'readonly title="نام کاربری قابل ویرایش نیست"':''}>
        </div>
        
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">شماره موبایل (Phone)</label>
          <input type="tel" id="usr_ph" value="${user.phone}" placeholder="09..." class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs outline-none text-left" dir="ltr">
        </div>
        <div class="flex items-center gap-3 mt-4 md:mt-0">
          <div class="w-12 h-12 rounded-xl bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden shrink-0 text-slate-400 font-black">
             ${isEdit ? user.avatar : '👤'}
          </div>
          <button type="button" onclick="showToast('info', 'آپلود تصویر در بک‌اند متصل می‌شود')" class="px-3 py-2 bg-white hover:bg-slate-50 text-indigo-600 text-[10px] font-bold rounded-lg border border-indigo-200 transition-colors shadow-sm">بارگذاری عکس پرسنلی</button>
        </div>
        <div class="col-span-1 md:col-span-2">
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">آدرس سکونت / استقرار (Address)</label>
          <input type="text" id="usr_addr" value="${user.address}" placeholder="آدرس جهت درج در پرونده..." class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 text-xs outline-none">
        </div>

        <div class="col-span-1 md:col-span-2 my-1 border-t border-slate-100"></div>

        <div class="col-span-1 md:col-span-2">
          <label class="block text-[11px] font-bold text-slate-600 mb-1.5">تخصیص نقش سازمانی (Role)</label>
          <select id="usr_role" class="w-full px-3 py-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-bold outline-none appearance-none cursor-pointer">
            ${roleOptions}
          </select>
        </div>
        
        <div class="col-span-1 md:col-span-2">
          <label class="block text-[11px] font-bold text-slate-600 mb-2">محدوده عملیاتی (دسترسی به کدام انبارها؟)</label>
          <div class="grid grid-cols-2 gap-2 bg-slate-50/50 p-3 rounded-xl border border-slate-200">
             ${projCheckboxes}
          </div>
        </div>

      </div>
    </form>
  `;

  showModal(
    isEdit ? `ویرایش پرونده: ${user.firstName} ${user.lastName}` : 'تعریف پرسنل جدید در سیستم', 
    formHTML, 'info',
    `<button onclick="saveUser('${userId || ''}')" class="px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-md active:scale-95 transition-all flex items-center gap-2" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        ${isEdit ? 'ذخیره تغییرات پرونده' : 'ایجاد کاربر و صدور دسترسی'}
     </button>
     <button onclick="closeModal()" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors">انصراف</button>`,
    'max-w-2xl'
  );
}

function saveUser(userId) {
  const fn = document.getElementById('usr_fn').value.trim();
  const ln = document.getElementById('usr_ln').value.trim();
  const un = document.getElementById('usr_un').value.trim();
  const roleId = document.getElementById('usr_role').value;
  
  if(!fn || !ln || !un) return showToast('error', 'وارد کردن نام، نام خانوادگی و کد پرسنلی الزامی است.');

  // جمع‌آوری پروژه‌های تیک‌خورده
  const projects = Array.from(document.querySelectorAll('.usr-proj-checkbox:checked')).map(cb => cb.value);

  if (userId) {
    // ویرایش
    const u = appState.users.find(x => x.id === userId);
    u.firstName = fn; u.lastName = ln; u.nationalCode = document.getElementById('usr_nc').value;
    u.phone = document.getElementById('usr_ph').value; u.address = document.getElementById('usr_addr').value;
    u.roleId = roleId; u.projects = projects;
    showToast('success', 'پروفایل کاربر با موفقیت بروزرسانی شد.');
  } else {
    // بررسی تکراری بودن یوزرنیم
    if(appState.users.some(x => x.username === un)) return showToast('error', 'این کد پرسنلی قبلاً در سیستم ثبت شده است.');
    
    appState.users.unshift({
      id: 'U' + Date.now(), firstName: fn, lastName: ln, username: un,
      nationalCode: document.getElementById('usr_nc').value, phone: document.getElementById('usr_ph').value,
      address: document.getElementById('usr_addr').value, roleId: roleId,
      projects: projects, avatar: fn.charAt(0), status: 'active'
    });
    showToast('success', 'پرسنل جدید با موفقیت به سیستم اضافه شد.');
  }
  closeModal();
  renderUsersTabContent('users');
}

function toggleUserStatus(userId) {
  const u = appState.users.find(x => x.id === userId);
  if (u) {
    if (u.status === 'suspended') {
      u.status = 'active';
      showToast('success', `حساب کاربری ${u.firstName} مجدداً فعال شد.`);
    } else {
      u.status = 'suspended';
      showToast('warning', `دسترسی ${u.firstName} به سیستم معلق شد.`);
    }
    renderUsersTabContent('users');
  }
}

function resetPassword(userId) {
  showModal('ریست رمز عبور', 'آیا مطمئن هستید که می‌خواهید رمز عبور این کاربر را به حالت پیش‌فرض (کد ملی) بازنشانی کنید؟', 'warning',
    `<button onclick="closeModal();showToast('success','رمز عبور با موفقیت ریست شد')" class="px-5 py-2 rounded-xl text-xs font-bold text-white bg-amber-500 shadow-md">بله، ریست شود</button>
     <button onclick="closeModal()" class="px-5 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl">انصراف</button>`
  );
}


// توابع خالی (Placeholder) برای سایر بخش‌ها
function getTasks() { return `<div class="p-8 text-center text-slate-500 font-bold">بخش وظایف و پیش‌نویس‌ها در دست توسعه است...</div>`; }
function getLabels() { return `<div class="p-8 text-center text-slate-500 font-bold">بخش لیبل‌زن هوشمند در دست توسعه است...</div>`; }
function getFeeding() { return `<div class="p-8 text-center text-slate-500 font-bold">ماژول تغذیه سامانه در دست توسعه است...</div>`; }
function getSettings() { return `<div class="p-8 text-center text-slate-500 font-bold">تنظیمات سیستم در دست توسعه است...</div>`; }
function getField() { return `<div class="p-8 text-center text-slate-500 font-bold">میز کار میدانی انباردار در دست توسعه است...</div>`; }
function initDragDrop() {}