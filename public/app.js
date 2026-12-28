const $ = (id) => document.getElementById(id);

const els = {
  boot: $('boot'),
  loginView: $('login-view'),
  appView: $('app-view'),
  boardView: $('board-view'),
  createView: $('create-view'),
  navLinks: Array.from(document.querySelectorAll('[data-view-link]')),
  loginForm: $('login-form'),
  loginName: $('login-name'),
  loginError: $('login-error'),
  loginSubmit: $('login-submit'),
  loginRoster: $('login-roster'),
  rosterList: $('roster-list'),
  themeToggle: $('theme-toggle'),
  meChip: document.querySelector('.you'),
  meAvatar: $('me-avatar'),
  meName: $('me-name'),
  switchUser: $('switch-user'),
  teamSummary: $('team-summary'),
  teamAvatars: $('team-avatars'),
  teamLabel: $('team-label'),
  todayLabel: $('today-label'),
  createDate: $('create-date'),
  pageSummary: $('page-summary'),
  addForm: $('add-form'),
  taskTitle: $('task-title'),
  taskDescription: $('task-description'),
  taskAssignee: $('task-assignee'),
  taskDue: $('task-due'),
  addSubmit: $('add-submit'),
  addError: $('add-error'),
  filterButtons: Array.from(document.querySelectorAll('[data-filter]')),
  searchInput: $('search'),
  statusTabs: $('status-tabs'),
  statusTabButtons: Array.from(document.querySelectorAll('[data-status]')).filter((button) =>
    button.classList.contains('status-tab'),
  ),
  board: $('board'),
  boardLoading: $('board-loading'),
  boardEmpty: $('board-empty'),
  emptyTitle: $('empty-title'),
  emptyText: $('empty-text'),
  emptyAction: $('empty-action'),
  boardError: $('board-error'),
  boardErrorText: $('board-error-text'),
  boardRetry: $('board-retry'),
  taskDialog: $('task-dialog'),
  editForm: $('edit-form'),
  editTitle: $('edit-title'),
  editAssignee: $('edit-assignee'),
  editDue: $('edit-due'),
  editNotes: $('edit-notes'),
  editMeta: $('edit-meta'),
  editError: $('edit-error'),
  editSave: $('edit-save'),
  editCancel: $('edit-cancel'),
  dialogClose: $('dialog-close'),
  deleteStart: $('delete-start'),
  deleteConfirm: $('delete-confirm'),
  deleteCancel: $('delete-cancel'),
  deleteYes: $('delete-yes'),
  toast: $('toast'),
  taskTemplate: $('task-template'),
  main: $('main'),
  langToggles: Array.from(document.querySelectorAll('[data-lang-toggle]')),
  metaDescription: document.querySelector('meta[name="description"]'),
};

const LANG_KEY = 'pact-lang';
const THEME_KEY = 'pact-theme';
const NAME_PATTERN = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N}\u200c .'-]*$/u;

const STRINGS = {
  en: {
    skip: 'Skip to content',
    boot: 'Opening the list...',
    'meta.description':
      'Pact is a shared team to-do list. Sign in with your name, no password.',
    'login.title': 'A shared list your team can keep.',
    'login.lede':
      'No passwords. Type your name, add tasks, and see who is doing what.',
    'login.roster': 'On this list',
    'login.foot': 'One list. Everyone sees the same thing.',
    'login.signin': 'Sign in',
    'login.heading': 'What should we call you?',
    'login.name': 'Your name',
    'login.namePlaceholder': 'e.g. Mina',
    'login.hint': 'Use the same name every time so your tasks stay yours.',
    'login.submit': 'Open the list',
    'login.opening': 'Opening...',
    'login.expired': 'Your session ended. Enter your name to open the list again.',
    'nav.pages': 'Pages',
    'nav.board': 'Board',
    'nav.new': 'New task',
    'theme.dark': 'Switch to dark theme',
    'theme.light': 'Switch to light theme',
    'user.signedIn': 'Signed in',
    'user.switch': 'Switch name',
    'lang.other': 'فارسی',
    'lang.toFa': 'Switch to Persian',
    'lang.toEn': 'Switch to English',
    'board.pageTitle': 'Team list',
    'board.filterLabel': 'Filter by person',
    'board.filter.all': 'Everyone',
    'board.filter.mine': 'Mine',
    'board.filter.unassigned': 'Unassigned',
    'board.search': 'Search',
    'board.searchPlaceholder': 'Title or description',
    'board.statusLabel': 'Show status',
    'board.loading': "Loading the team's tasks...",
    'board.aria': 'Task board',
    'board.summary.empty': 'No tasks yet',
    'board.summary': '{open} open · {done} done',
    'board.loadingSummary': 'Loading tasks',
    'board.unavailable': 'Board unavailable',
    'board.error.load':
      'The board could not load. Check that the server is running, then try again.',
    'board.error.poll':
      'The board could not refresh. You can keep working, but changes from teammates will not appear until it reconnects.',
    retry: 'Try again',
    retryNow: 'Retry now',
    'status.todo': 'To do',
    'status.doing': 'Doing',
    'status.done': 'Done',
    'column.empty.todo': 'Nothing to do.',
    'column.empty.doing': 'Nothing in progress.',
    'column.empty.done': 'Nothing done yet.',
    'empty.noTasks.title': 'No tasks yet.',
    'empty.noTasks.text':
      'Add the first task and it will show up here for the whole team.',
    'empty.noTasks.action': 'Add the first task',
    'empty.noMatch.title': 'No tasks match this view.',
    'empty.noMatch.text': 'Try another person or clear the search.',
    'empty.noMatch.action': 'Clear filters',
    'card.unassigned': 'Unassigned',
    'card.start': 'Start',
    'card.reopen': 'Reopen',
    'card.addDetails': 'Add details',
    'card.editDetails': 'Edit details',
    'card.aria.open': 'Open task: {title}',
    'card.aria.markDone': 'Mark "{title}" as done',
    'card.aria.reopen': 'Reopen "{title}"',
    'card.aria.start': 'Start "{title}"',
    'card.aria.addDescription': 'Add description for "{title}"',
    'card.aria.editDescription': 'Edit description for "{title}"',
    'due.prefix': 'Due {date}',
    'due.overdue': 'Overdue · {date}',
    'due.today': 'Due today',
    'due.tomorrow': 'Due tomorrow',
    'due.tooltip': 'Due {date}',
    'assign.anyone': 'Anyone',
    'assign.unassigned': 'Unassigned',
    'team.one': '{count} person',
    'team.other': '{count} people',
    'me.signedIn': 'Signed in as {name}',
    someone: 'Someone',
    'create.title': 'What needs doing?',
    'create.lede': 'Write the task, add context, and choose who owns it.',
    'create.task': 'Task',
    'create.taskPlaceholder': 'Type a task',
    'create.description': 'Description',
    'create.optional': '(optional)',
    'create.descriptionPlaceholder': 'What should the team know?',
    'create.assign': 'Assign to',
    'create.due': 'Due',
    'create.submit': 'Add to board',
    'create.back': 'Back to board',
    'create.note': 'Everyone on this list sees the task.',
    'footer.note': 'Names only. Everyone on this list can edit every task.',
    'dialog.task': 'Task',
    'dialog.title': 'Task details',
    'dialog.close': 'Close task details',
    'dialog.titleLabel': 'Title',
    'dialog.assignee': 'Assigned to',
    'dialog.due': 'Due date',
    'dialog.status': 'Status',
    'dialog.description': 'Description',
    'dialog.deleteConfirm':
      'Delete this task for everyone? This cannot be undone.',
    'dialog.keep': 'Keep task',
    'dialog.deleteAll': 'Delete for everyone',
    'dialog.delete': 'Delete task',
    'dialog.cancel': 'Cancel',
    'dialog.save': 'Save changes',
    'dialog.meta.by': 'Added by {name} on {date}',
    'dialog.meta.on': 'Added on {date}',
    'busy.saving': 'Saving...',
    'busy.deleting': 'Deleting...',
    'busy.adding': 'Adding...',
    'toast.status.done': 'Task marked done.',
    'toast.status.doing': 'Task moved to Doing.',
    'toast.status.todo': 'Task reopened.',
    'toast.deletedByTeammate': 'That task was already deleted by a teammate.',
    'toast.taskAdded': 'Task added to the board.',
    'toast.taskAddedReset': 'Task added. View reset to Everyone to show it.',
    'toast.taskSaved': 'Task saved.',
    'toast.taskSavedReset': 'Task saved. View reset to Everyone to show it.',
    'toast.taskDeleted': 'Task deleted.',
    'error.network':
      'Cannot reach the server. Check that it is running, then try again.',
    'error.generic': 'Something went wrong. Try again.',
    'name.required': 'Enter your name to open the list.',
    'name.short': 'Use at least 2 characters for your name.',
    'name.long': 'Keep your name under 41 characters.',
    'name.chars': 'Use letters, numbers, spaces, apostrophes, periods, or hyphens.',
    'name.include': 'Include a letter or number in your name.',
    'title.required': 'Add a task title.',
    'title.long': 'Keep the title under 141 characters.',
    'notes.text': 'Notes must be text.',
    'notes.long': 'Keep notes under 601 characters.',
    'due.invalid': 'Use a valid due date.',
    'status.invalid': 'Choose To do, Doing, or Done.',
    'signin.required': 'Sign in with your name to open the list.',
    'assignee.choose': 'Choose a teammate from the list.',
    'assignee.gone': 'That teammate is no longer on the list.',
    'task.notFound': 'That task was not found.',
    'task.gone': 'That task no longer exists. A teammate may have deleted it.',
    'nothing.update': 'Nothing to update.',
    'server.error': 'Something went wrong on the server. Try again.',
    noscript:
      'Pact needs JavaScript to sign in and show the board. Enable JavaScript and reload this page.',
    'title.board': 'Pact · Team to-do list',
    'title.new': 'Pact · New task',
    'title.login': 'Pact · Sign in',
  },
  fa: {
    skip: 'رفتن به محتوا',
    boot: 'در حال باز کردن فهرست...',
    'meta.description':
      'Pact یک فهرست کار مشترک برای تیم است. با نام خود وارد شوید، بدون رمز عبور.',
    'login.title': 'فهرست مشترکی که تیمتان نگهش می‌دارد.',
    'login.lede':
      'بدون رمز عبور. نامتان را بنویسید، کار اضافه کنید و ببینید هر کس چه کاری انجام می‌دهد.',
    'login.roster': 'اعضای این فهرست',
    'login.foot': 'یک فهرست. همه یک چیز را می‌بینند.',
    'login.signin': 'ورود',
    'login.heading': 'شما را چه صدا کنیم؟',
    'login.name': 'نام شما',
    'login.namePlaceholder': 'مثلاً مینا',
    'login.hint': 'هر بار همین نام را بنویسید تا کارهایتان برای خودتان بماند.',
    'login.submit': 'باز کردن فهرست',
    'login.opening': 'در حال باز کردن...',
    'login.expired':
      'نشست شما پایان یافت. برای باز کردن دوباره فهرست، نام خود را وارد کنید.',
    'nav.pages': 'صفحه‌ها',
    'nav.board': 'تخته',
    'nav.new': 'کار جدید',
    'theme.dark': 'تغییر به پوسته تیره',
    'theme.light': 'تغییر به پوسته روشن',
    'user.signedIn': 'وارد شده',
    'user.switch': 'تغییر نام',
    'lang.other': 'English',
    'lang.toFa': 'تغییر به فارسی',
    'lang.toEn': 'تغییر به انگلیسی',
    'board.pageTitle': 'فهرست تیم',
    'board.filterLabel': 'فیلتر بر اساس فرد',
    'board.filter.all': 'همه',
    'board.filter.mine': 'مال من',
    'board.filter.unassigned': 'بدون مسئول',
    'board.search': 'جستجو',
    'board.searchPlaceholder': 'عنوان یا توضیحات',
    'board.statusLabel': 'نمایش وضعیت',
    'board.loading': 'در حال بارگذاری کارهای تیم...',
    'board.aria': 'تخته کارها',
    'board.summary.empty': 'هنوز کاری نیست',
    'board.summary': '{open} باز · {done} انجام‌شده',
    'board.loadingSummary': 'در حال بارگذاری کارها',
    'board.unavailable': 'تخته در دسترس نیست',
    'board.error.load':
      'تخته بارگذاری نشد. بررسی کنید که سرور در حال اجرا باشد و دوباره تلاش کنید.',
    'board.error.poll':
      'تخته به‌روزرسانی نشد. می‌توانید به کار ادامه دهید، اما تغییرات هم‌تیمی‌ها تا زمانی که دوباره وصل شود نمایش داده نمی‌شود.',
    retry: 'تلاش دوباره',
    retryNow: 'همین حالا دوباره تلاش کنید',
    'status.todo': 'برای انجام',
    'status.doing': 'در حال انجام',
    'status.done': 'انجام‌شده',
    'column.empty.todo': 'کاری برای انجام نیست.',
    'column.empty.doing': 'کاری در حال انجام نیست.',
    'column.empty.done': 'هنوز کاری انجام نشده.',
    'empty.noTasks.title': 'هنوز کاری نیست.',
    'empty.noTasks.text':
      'اولین کار را اضافه کنید تا اینجا برای همه تیم نمایش داده شود.',
    'empty.noTasks.action': 'افزودن اولین کار',
    'empty.noMatch.title': 'هیچ کاری با این نمایش مطابقت ندارد.',
    'empty.noMatch.text': 'فرد دیگری را امتحان کنید یا جستجو را پاک کنید.',
    'empty.noMatch.action': 'پاک کردن فیلترها',
    'card.unassigned': 'بدون مسئول',
    'card.start': 'شروع',
    'card.reopen': 'بازگشایی',
    'card.addDetails': 'افزودن جزئیات',
    'card.editDetails': 'ویرایش جزئیات',
    'card.aria.open': 'باز کردن کار: {title}',
    'card.aria.markDone': 'علامت‌گذاری «{title}» به‌عنوان انجام‌شده',
    'card.aria.reopen': 'بازگشایی «{title}»',
    'card.aria.start': 'شروع «{title}»',
    'card.aria.addDescription': 'افزودن توضیحات برای «{title}»',
    'card.aria.editDescription': 'ویرایش توضیحات برای «{title}»',
    'due.prefix': 'سررسید {date}',
    'due.overdue': 'عقب‌افتاده · {date}',
    'due.today': 'سررسید امروز',
    'due.tomorrow': 'سررسید فردا',
    'due.tooltip': 'سررسید {date}',
    'assign.anyone': 'هر کسی',
    'assign.unassigned': 'بدون مسئول',
    'team.one': '{count} نفر',
    'team.other': '{count} نفر',
    'me.signedIn': 'وارد شده با نام {name}',
    someone: 'یک نفر',
    'create.title': 'چه کاری باید انجام شود؟',
    'create.lede':
      'کار را بنویسید، توضیح اضافه کنید و مشخص کنید چه کسی مسئول آن است.',
    'create.task': 'کار',
    'create.taskPlaceholder': 'عنوان کار را بنویسید',
    'create.description': 'توضیحات',
    'create.optional': '(اختیاری)',
    'create.descriptionPlaceholder': 'تیم چه چیزی باید بداند؟',
    'create.assign': 'واگذار به',
    'create.due': 'سررسید',
    'create.submit': 'افزودن به تخته',
    'create.back': 'بازگشت به تخته',
    'create.note': 'همه اعضای این فهرست این کار را می‌بینند.',
    'footer.note': 'فقط نام. هر کسی در این فهرست می‌تواند هر کاری را ویرایش کند.',
    'dialog.task': 'کار',
    'dialog.title': 'جزئیات کار',
    'dialog.close': 'بستن جزئیات کار',
    'dialog.titleLabel': 'عنوان',
    'dialog.assignee': 'مسئول',
    'dialog.due': 'تاریخ سررسید',
    'dialog.status': 'وضعیت',
    'dialog.description': 'توضیحات',
    'dialog.deleteConfirm': 'این کار برای همه حذف شود؟ این کار برگشت‌پذیر نیست.',
    'dialog.keep': 'نگه داشتن کار',
    'dialog.deleteAll': 'حذف برای همه',
    'dialog.delete': 'حذف کار',
    'dialog.cancel': 'انصراف',
    'dialog.save': 'ذخیره تغییرات',
    'dialog.meta.by': 'اضافه‌شده توسط {name} در {date}',
    'dialog.meta.on': 'اضافه‌شده در {date}',
    'busy.saving': 'در حال ذخیره...',
    'busy.deleting': 'در حال حذف...',
    'busy.adding': 'در حال افزودن...',
    'toast.status.done': 'کار به‌عنوان انجام‌شده علامت خورد.',
    'toast.status.doing': 'کار به «در حال انجام» منتقل شد.',
    'toast.status.todo': 'کار دوباره باز شد.',
    'toast.deletedByTeammate':
      'این کار قبلاً توسط یکی از هم‌تیمی‌ها حذف شده است.',
    'toast.taskAdded': 'کار به تخته اضافه شد.',
    'toast.taskAddedReset': 'کار اضافه شد. نمایش به «همه» برگشت تا کار دیده شود.',
    'toast.taskSaved': 'کار ذخیره شد.',
    'toast.taskSavedReset': 'کار ذخیره شد. نمایش به «همه» برگشت تا کار دیده شود.',
    'toast.taskDeleted': 'کار حذف شد.',
    'error.network':
      'ارتباط با سرور برقرار نشد. بررسی کنید که سرور در حال اجرا باشد و دوباره تلاش کنید.',
    'error.generic': 'مشکلی پیش آمد. دوباره تلاش کنید.',
    'name.required': 'برای باز کردن فهرست، نام خود را وارد کنید.',
    'name.short': 'نام باید حداقل ۲ نویسه باشد.',
    'name.long': 'نام نباید بیشتر از ۴۰ نویسه باشد.',
    'name.chars':
      'فقط از حروف، اعداد، فاصله، آپستروف، نقطه یا خط تیره استفاده کنید.',
    'name.include': 'نام باید حداقل یک حرف یا عدد داشته باشد.',
    'title.required': 'عنوان کار را وارد کنید.',
    'title.long': 'عنوان نباید بیشتر از ۱۴۰ نویسه باشد.',
    'notes.text': 'توضیحات باید متن باشد.',
    'notes.long': 'توضیحات نباید بیشتر از ۶۰۰ نویسه باشد.',
    'due.invalid': 'تاریخ سررسید معتبر وارد کنید.',
    'status.invalid':
      'یکی از وضعیت‌های «برای انجام»، «در حال انجام» یا «انجام‌شده» را انتخاب کنید.',
    'signin.required': 'برای باز کردن فهرست با نام خود وارد شوید.',
    'assignee.choose': 'یکی از هم‌تیمی‌ها را از فهرست انتخاب کنید.',
    'assignee.gone': 'این هم‌تیمی دیگر در فهرست نیست.',
    'task.notFound': 'این کار پیدا نشد.',
    'task.gone':
      'این کار دیگر وجود ندارد. ممکن است یکی از هم‌تیمی‌ها آن را حذف کرده باشد.',
    'nothing.update': 'چیزی برای به‌روزرسانی نیست.',
    'server.error': 'مشکلی در سرور پیش آمد. دوباره تلاش کنید.',
    noscript:
      'برای ورود و نمایش تخته، Pact به جاوااسکریپت نیاز دارد. جاوااسکریپت را فعال کنید و صفحه را دوباره بارگذاری کنید.',
    'title.board': 'Pact · فهرست کارهای تیم',
    'title.new': 'Pact · کار جدید',
    'title.login': 'Pact · ورود',
  },
};

const SERVER_ERROR_KEYS = {
  'Enter your name to open the list.': 'name.required',
  'Use at least 2 characters for your name.': 'name.short',
  'Keep your name under 41 characters.': 'name.long',
  'Use letters, numbers, spaces, apostrophes, periods, or hyphens.': 'name.chars',
  'Include a letter or number in your name.': 'name.include',
  'Add a task title.': 'title.required',
  'Keep the title under 141 characters.': 'title.long',
  'Notes must be text.': 'notes.text',
  'Keep notes under 601 characters.': 'notes.long',
  'Use a valid due date.': 'due.invalid',
  'Choose To do, Doing, or Done.': 'status.invalid',
  'Sign in with your name to open the list.': 'signin.required',
  'Choose a teammate from the list.': 'assignee.choose',
  'That teammate is no longer on the list.': 'assignee.gone',
  'That task was not found.': 'task.notFound',
  'That task no longer exists. A teammate may have deleted it.': 'task.gone',
  'Nothing to update.': 'nothing.update',
  'Something went wrong on the server. Try again.': 'server.error',
  'Send a JSON object.': 'error.generic',
  'Send valid JSON.': 'error.generic',
  'The request could not be read.': 'error.generic',
};

function t(key, vars = {}) {
  const table = STRINGS[state.lang] || STRINGS.en;
  const template = table[key] ?? STRINGS.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match,
  );
}

function formatNumber(value) {
  return new Intl.NumberFormat(state.lang === 'fa' ? 'fa-IR' : 'en-US').format(value);
}

function formatTeamCount(count) {
  return t(count === 1 ? 'team.one' : 'team.other', { count: formatNumber(count) });
}

function statusLabel(status) {
  return t(`status.${status}`);
}

function columnEmpty(status) {
  return t(`column.empty.${status}`);
}

function translateServerError(message) {
  if (state.lang !== 'fa') return message;
  const key = SERVER_ERROR_KEYS[message];
  return key ? t(key) : message;
}

function applyStaticTranslations() {
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = t(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll('[data-i18n-aria-label]')) {
    element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  }
  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) {
    element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
  }
  for (const element of document.querySelectorAll('[data-i18n-title]')) {
    element.setAttribute('title', t(element.dataset.i18nTitle));
  }
  if (els.metaDescription) {
    els.metaDescription.setAttribute('content', t('meta.description'));
  }
  for (const button of els.langToggles) {
    const labelElement = button.querySelector('[data-lang-label]');
    if (labelElement) {
      labelElement.textContent = t('lang.other');
      labelElement.lang = state.lang === 'fa' ? 'en' : 'fa';
      labelElement.dir = state.lang === 'fa' ? 'ltr' : 'rtl';
    } else {
      button.textContent = t('lang.other');
    }
    const accessibleLabel = state.lang === 'fa' ? t('lang.toEn') : t('lang.toFa');
    button.setAttribute('aria-label', accessibleLabel);
    button.title = accessibleLabel;
  }
}

function applyLanguage(lang, { persist = true } = {}) {
  state.lang = lang === 'fa' ? 'fa' : 'en';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
  if (persist) {
    try {
      window.localStorage.setItem(LANG_KEY, state.lang);
    } catch {
      // The language still applies for this page view when storage is unavailable.
    }
  }
  applyStaticTranslations();
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  updateToday();

  if (state.user) {
    renderMe();
    syncMemberOptions();
    if (state.hasLoaded) renderBoard();
    if (state.boardErrorKind) showBoardError(state.boardErrorKind);
    applyView(state.view);
  } else if (!els.loginView.hidden) {
    document.title = t('title.login');
    renderRoster(state.roster);
  }
}

function initLanguage() {
  let stored = null;
  try {
    stored = window.localStorage.getItem(LANG_KEY);
  } catch {
    stored = null;
  }
  const browserLanguage = (navigator.language || '').toLowerCase();
  const initial =
    stored === 'fa' || stored === 'en'
      ? stored
      : browserLanguage.startsWith('fa')
        ? 'fa'
        : 'en';
  applyLanguage(initial, { persist: false });
}

const state = {
  lang: 'en',
  user: null,
  members: [],
  roster: [],
  tasks: [],
  filter: 'all',
  query: '',
  mobileStatus: 'todo',
  hasLoaded: false,
  pollTimer: null,
  pollInFlight: false,
  taskBusy: new Set(),
  addBusy: false,
  editBusy: false,
  deleteBusy: false,
  dialogOpener: null,
  toastTimer: null,
  renderedDay: null,
  view: 'board',
  boardErrorKind: null,
};

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function api(path, { method = 'GET', body } = {}) {
  const options = { method, credentials: 'same-origin' };
  if (body !== undefined) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(path, options);
  } catch {
    throw new ApiError(0, t('error.network'));
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message = (data && data.error) || t('error.generic');
    throw new ApiError(
      response.status,
      translateServerError(message),
    );
  }
  return data;
}

function initials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  const first = Array.from(words[0])[0] || '?';
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] || '' : '';
  return `${first}${last}`.toUpperCase();
}

function memberById(id) {
  return state.members.find((member) => member.id === id) || null;
}

function memberName(id) {
  const member = memberById(id);
  return member ? member.name : t('someone');
}

function upsertTask(task) {
  const index = state.tasks.findIndex((candidate) => candidate.id === task.id);
  if (index >= 0) state.tasks[index] = task;
  else state.tasks.push(task);
}

function todayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dateFromISO(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDateShort(value) {
  const date = dateFromISO(value);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return new Intl.DateTimeFormat(state.lang === 'fa' ? 'fa-IR' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    ...(sameYear ? {} : { year: 'numeric' }),
  }).format(date);
}

function formatDateLong(value) {
  return new Intl.DateTimeFormat(state.lang === 'fa' ? 'fa-IR' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
}

function dueInfo(task) {
  if (!task.dueDate) return null;
  if (task.status === 'done') {
    return {
      text: t('due.prefix', { date: formatDateShort(task.dueDate) }),
      className: '',
    };
  }
  const today = startOfDay(new Date());
  const due = dateFromISO(task.dueDate);
  const days = Math.round((due - today) / 86_400_000);
  if (days < 0) {
    return {
      text: t('due.overdue', { date: formatDateShort(task.dueDate) }),
      className: 'due--late',
    };
  }
  if (days === 0) return { text: t('due.today'), className: 'due--today' };
  if (days === 1) return { text: t('due.tomorrow'), className: '' };
  return {
    text: t('due.prefix', { date: formatDateShort(task.dueDate) }),
    className: '',
  };
}

function updateToday() {
  const dateText = new Intl.DateTimeFormat(state.lang === 'fa' ? 'fa-IR' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());
  els.todayLabel.textContent = dateText;
  els.createDate.textContent = dateText;
  els.taskDue.min = todayISO();
  state.renderedDay = todayISO();
}

function viewFromHash() {
  return window.location.hash === '#/new' ? 'new' : 'board';
}

function applyView(view, { focusTitle = false, focusMain = false } = {}) {
  const isNew = view === 'new';
  state.view = isNew ? 'new' : 'board';
  els.boardView.hidden = isNew;
  els.createView.hidden = !isNew;
  for (const link of els.navLinks) {
    if (link.dataset.viewLink === state.view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = isNew ? t('title.new') : t('title.board');

  if (isNew) {
    updateToday();
    if (focusTitle) {
      window.requestAnimationFrame(() => els.taskTitle.focus({ preventScroll: true }));
    }
  } else if (focusMain) {
    window.requestAnimationFrame(() => els.main.focus({ preventScroll: true }));
  }
}

function goToView(view, options = {}) {
  const target = view === 'new' ? '#/new' : '#/board';
  if (window.location.hash !== target) {
    window.history.pushState(null, '', target);
  }
  applyView(view, options);
}

function handleRouteChange() {
  if (!state.user || els.appView.hidden) return;
  const view = viewFromHash();
  applyView(view, { focusTitle: view === 'new', focusMain: view === 'board' });
}

function applyTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const label = dark ? t('theme.light') : t('theme.dark');
  els.themeToggle.setAttribute('aria-label', label);
  els.themeToggle.title = label;
}

function initTheme() {
  let stored = null;
  try {
    stored = window.localStorage.getItem(THEME_KEY);
  } catch {
    stored = null;
  }
  applyTheme(stored === 'dark' ? 'dark' : 'light');
}

function showError(element, message) {
  element.textContent = message || '';
  element.hidden = !message;
}

function setBusy(button, busy, busyText, normalText) {
  button.disabled = busy;
  button.textContent = busy ? busyText : normalText;
}

function showToast(message) {
  if (state.toastTimer) window.clearTimeout(state.toastTimer);
  els.toast.textContent = message;
  els.toast.hidden = false;
  state.toastTimer = window.setTimeout(() => {
    els.toast.hidden = true;
    state.toastTimer = null;
  }, 3600);
}

function cleanName(value) {
  const name = value
    .normalize('NFKC')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  if (!name) return { error: t('name.required') };
  const length = Array.from(name).length;
  if (length < 2) return { error: t('name.short') };
  if (length > 40) return { error: t('name.long') };
  if (!NAME_PATTERN.test(name) || !/[\p{L}\p{N}]/u.test(name)) {
    return { error: t('name.chars') };
  }
  return { name };
}

function cleanTitle(value) {
  const title = value.replace(/\s+/g, ' ').trim();
  if (!title) return { error: t('title.required') };
  if (Array.from(title).length > 140) {
    return { error: t('title.long') };
  }
  return { title };
}

function setLoginError(message) {
  showError(els.loginError, message);
  if (message) els.loginName.setAttribute('aria-invalid', 'true');
  else els.loginName.removeAttribute('aria-invalid');
}

function setAddError(message) {
  showError(els.addError, message);
  if (message) els.taskTitle.setAttribute('aria-invalid', 'true');
  else els.taskTitle.removeAttribute('aria-invalid');
}

function setEditError(message) {
  showError(els.editError, message);
  if (message) els.editError.scrollIntoView({ block: 'nearest' });
}

function updateFilterButtons() {
  for (const button of els.filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === state.filter));
  }
}

function setMobileStatus(status) {
  if (!['todo', 'doing', 'done'].includes(status)) return;
  state.mobileStatus = status;
  els.board.dataset.mobileStatus = status;
  for (const button of els.statusTabButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.status === status));
  }
}

function setSelectOptions(select, placeholder, selected) {
  select.replaceChildren();
  const placeholderOption = new Option(placeholder, '');
  placeholderOption.dir = 'auto';
  select.append(placeholderOption);
  for (const member of state.members) {
    const option = new Option(member.name, member.id);
    option.dir = 'auto';
    select.append(option);
  }
  const wanted = selected && Array.from(select.options).some((option) => option.value === selected);
  select.value = wanted ? selected : '';
}

function syncMemberOptions({ initial = false } = {}) {
  const addWanted =
    initial || els.taskAssignee.dataset.ready !== '1'
      ? state.user && state.user.id
      : els.taskAssignee.value;
  setSelectOptions(els.taskAssignee, t('assign.anyone'), addWanted);
  els.taskAssignee.dataset.ready = '1';

  if (!els.taskDialog.open) {
    const editWanted = els.editAssignee.value;
    setSelectOptions(els.editAssignee, t('assign.unassigned'), editWanted);
  }
}

function renderMe() {
  if (!state.user) return;
  els.meName.textContent = state.user.name;
  els.meName.dir = 'auto';
  els.meAvatar.textContent = initials(state.user.name);
  const label = t('me.signedIn', { name: state.user.name });
  els.meChip.title = label;
  els.meChip.setAttribute('aria-label', label);

  els.teamAvatars.replaceChildren();
  const shown = state.members.slice(0, 4);
  for (const member of shown) {
    const item = document.createElement('li');
    const avatar = document.createElement('span');
    avatar.className = 'avatar';
    avatar.textContent = initials(member.name);
    item.append(avatar);
    els.teamAvatars.append(item);
  }
  if (state.members.length > 4) {
    const item = document.createElement('li');
    const avatar = document.createElement('span');
    avatar.className = 'avatar';
    avatar.textContent = `+${state.members.length - 4}`;
    item.append(avatar);
    els.teamAvatars.append(item);
  }
  const count = state.members.length;
  els.teamLabel.textContent = formatTeamCount(count);
  els.teamSummary.hidden = count === 0;
}

function renderRoster(members) {
  els.rosterList.replaceChildren();
  if (!members || members.length === 0) {
    els.loginRoster.hidden = true;
    return;
  }
  for (const member of members) {
    const item = document.createElement('li');
    item.className = 'roster-person';
    const avatar = document.createElement('span');
    avatar.className = 'avatar avatar--sm';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = initials(member.name);
    const name = document.createElement('span');
    name.className = 'roster-person__name';
    name.textContent = member.name;
    name.dir = 'auto';
    item.append(avatar, name);
    els.rosterList.append(item);
  }
  els.loginRoster.hidden = false;
}

async function loadRoster() {
  try {
    const data = await api('/api/roster');
    state.roster = data.members;
    renderRoster(data.members);
  } catch {
    state.roster = [];
    renderRoster([]);
  }
}

function taskMatchesView(task) {
  if (state.filter === 'mine' && task.assigneeId !== state.user.id) return false;
  if (state.filter === 'unassigned' && task.assigneeId !== null) return false;
  const query = state.query.trim().toLowerCase();
  if (!query) return true;
  const haystack = [task.title, task.notes || '', memberName(task.assigneeId)]
    .join('\n')
    .toLowerCase();
  return haystack.includes(query);
}

function visibleTasks() {
  return state.tasks.filter(taskMatchesView);
}

function compareTasks(a, b, status) {
  if (status === 'done') {
    const aTime = a.completedAt || a.updatedAt || a.createdAt;
    const bTime = b.completedAt || b.updatedAt || b.createdAt;
    return bTime.localeCompare(aTime);
  }
  const aDue = a.dueDate || '9999-99-99';
  const bDue = b.dueDate || '9999-99-99';
  if (aDue !== bDue) return aDue < bDue ? -1 : 1;
  return (a.createdAt || '').localeCompare(b.createdAt || '');
}

function buildTaskCard(task) {
  const fragment = els.taskTemplate.content.cloneNode(true);
  const card = fragment.querySelector('.task-card');
  card.dataset.taskId = task.id;
  card.dataset.status = task.status;

  const checkbox = card.querySelector('.check__input');
  checkbox.checked = task.status === 'done';
  checkbox.dataset.action = 'toggle';
  checkbox.setAttribute(
    'aria-label',
    task.status === 'done'
      ? t('card.aria.reopen', { title: task.title })
      : t('card.aria.markDone', { title: task.title }),
  );

  const titleButton = card.querySelector('.task-card__title');
  titleButton.textContent = task.title;
  titleButton.dataset.action = 'open';
  titleButton.setAttribute('aria-label', t('card.aria.open', { title: task.title }));

  const note = card.querySelector('.task-card__note');
  if (task.notes) {
    note.textContent = task.notes;
    note.hidden = false;
  }

  const assignee = memberById(task.assigneeId);
  const assigneeWrap = card.querySelector('.assignee');
  const avatar = card.querySelector('.avatar');
  const name = card.querySelector('.assignee__name');
  if (assignee) {
    avatar.textContent = initials(assignee.name);
    name.textContent = assignee.name;
  } else {
    avatar.hidden = true;
    assigneeWrap.classList.add('assignee--none');
    name.textContent = t('card.unassigned');
  }

  const due = card.querySelector('.due');
  const dueText = dueInfo(task);
  if (dueText) {
    due.textContent = dueText.text;
    if (dueText.className) due.classList.add(dueText.className);
    due.title = t('due.tooltip', {
      date: formatDateLong(`${task.dueDate}T12:00:00`),
    });
    due.hidden = false;
  }

  const advance = card.querySelector('[data-action="advance"]');
  if (task.status === 'todo') {
    advance.hidden = false;
    advance.textContent = t('card.start');
    advance.dataset.action = 'start';
    advance.setAttribute('aria-label', t('card.aria.start', { title: task.title }));
  } else if (task.status === 'done') {
    advance.hidden = false;
    advance.textContent = t('card.reopen');
    advance.dataset.action = 'reopen';
    advance.setAttribute('aria-label', t('card.aria.reopen', { title: task.title }));
  }

  const details = card.querySelector('[data-action="details"]');
  details.textContent = task.notes ? t('card.editDetails') : t('card.addDetails');
  details.setAttribute(
    'aria-label',
    task.notes
      ? t('card.aria.editDescription', { title: task.title })
      : t('card.aria.addDescription', { title: task.title }),
  );

  return fragment;
}

function renderBoard() {
  if (!state.hasLoaded) return;

  const active = document.activeElement;
  let focusTarget = null;
  if (active && els.board.contains(active)) {
    const card = active.closest('[data-task-id]');
    const action = active.dataset && active.dataset.action;
    if (card && action) {
      focusTarget = { id: card.dataset.taskId, action };
    }
  }
  const activeWasInBoard = Boolean(active && els.board.contains(active));

  const visible = visibleTasks();
  const byStatus = { todo: [], doing: [], done: [] };
  for (const task of visible) {
    if (byStatus[task.status]) byStatus[task.status].push(task);
  }

  for (const status of Object.keys(byStatus)) {
    const list = els.board.querySelector(`[data-list="${status}"]`);
    const tasks = byStatus[status].sort((a, b) => compareTasks(a, b, status));
    list.replaceChildren();
    if (tasks.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'column__empty';
      empty.textContent = columnEmpty(status);
      list.append(empty);
    } else {
      for (const task of tasks) list.append(buildTaskCard(task));
    }
    const count = formatNumber(tasks.length);
    const columnCount = els.board.querySelector(`[data-col-count="${status}"]`);
    const tabCount = document.querySelector(`.status-tab [data-count="${status}"]`);
    if (columnCount) columnCount.textContent = count;
    if (tabCount) tabCount.textContent = count;
  }

  const openCount = state.tasks.filter((task) => task.status !== 'done').length;
  const doneCount = state.tasks.length - openCount;
  els.pageSummary.textContent =
    state.tasks.length === 0
      ? t('board.summary.empty')
      : t('board.summary', {
          open: formatNumber(openCount),
          done: formatNumber(doneCount),
        });

  els.boardLoading.hidden = true;
  els.boardError.hidden = true;

  if (visible.length === 0) {
    els.board.hidden = true;
    els.statusTabs.hidden = true;
    els.boardEmpty.hidden = false;
    if (state.tasks.length === 0) {
      els.emptyTitle.textContent = t('empty.noTasks.title');
      els.emptyText.textContent = t('empty.noTasks.text');
      els.emptyAction.textContent = t('empty.noTasks.action');
      els.emptyAction.dataset.action = 'focus-add';
    } else {
      els.emptyTitle.textContent = t('empty.noMatch.title');
      els.emptyText.textContent = t('empty.noMatch.text');
      els.emptyAction.textContent = t('empty.noMatch.action');
      els.emptyAction.dataset.action = 'clear-filters';
    }
    if (activeWasInBoard) els.emptyAction.focus({ preventScroll: true });
  } else {
    els.board.hidden = false;
    els.boardEmpty.hidden = true;
    els.statusTabs.hidden = false;

    if (focusTarget) {
      const selector = `[data-task-id="${CSS.escape(focusTarget.id)}"] [data-action="${focusTarget.action}"]`;
      const nextFocus = els.board.querySelector(selector);
      if (nextFocus && nextFocus.offsetParent !== null) {
        nextFocus.focus({ preventScroll: true });
      }
    }
  }

  state.renderedDay = todayISO();
}

function showLoading() {
  els.boardLoading.hidden = false;
  els.board.hidden = true;
  els.boardEmpty.hidden = true;
  els.statusTabs.hidden = true;
  els.boardError.hidden = true;
  els.pageSummary.textContent = t('board.loadingSummary');
}

function showBoardError(kind) {
  state.boardErrorKind = kind;
  if (kind === 'load') {
    els.boardErrorText.textContent = t('board.error.load');
    els.boardRetry.textContent = t('retry');
  } else {
    els.boardErrorText.textContent = t('board.error.poll');
    els.boardRetry.textContent = t('retryNow');
  }
  els.boardError.hidden = false;
}

function stopPolling() {
  if (state.pollTimer) {
    window.clearInterval(state.pollTimer);
    state.pollTimer = null;
  }
}

function startPolling() {
  if (state.pollTimer || !state.user) return;
  state.pollTimer = window.setInterval(() => {
    if (document.visibilityState === 'visible' && state.user && !state.pollInFlight) {
      fetchTasks();
    }
  }, 4000);
}

async function fetchTasks({ initial = false } = {}) {
  if (state.pollInFlight || !state.user) return false;
  state.pollInFlight = true;
  try {
    const data = await api('/api/tasks');
    const changed =
      !state.hasLoaded ||
      JSON.stringify(data.tasks) !== JSON.stringify(state.tasks) ||
      JSON.stringify(data.members) !== JSON.stringify(state.members);
    const wasLoaded = state.hasLoaded;
    const dayChanged = state.renderedDay !== todayISO();

    state.tasks = data.tasks;
    state.members = data.members;
    state.hasLoaded = true;

    if (dayChanged) updateToday();
    if (changed) {
      syncMemberOptions({ initial: initial || !wasLoaded });
      renderMe();
      renderBoard();
    } else if (dayChanged) {
      renderBoard();
    }
    els.boardError.hidden = true;
    startPolling();
    return true;
  } catch (error) {
    if (error.status === 401) {
      handleSessionExpired();
      return false;
    }
    if (!state.hasLoaded) {
      els.boardLoading.hidden = true;
      els.board.hidden = true;
      els.boardEmpty.hidden = true;
      els.statusTabs.hidden = true;
      els.pageSummary.textContent = t('board.unavailable');
      showBoardError('load');
    } else {
      stopPolling();
      showBoardError('poll');
    }
    return false;
  } finally {
    state.pollInFlight = false;
  }
}

function resetAppState() {
  stopPolling();
  state.tasks = [];
  state.members = [];
  state.hasLoaded = false;
  state.filter = 'all';
  state.query = '';
  state.mobileStatus = 'todo';
  state.pollInFlight = false;
  state.taskBusy.clear();
  state.addBusy = false;
  state.editBusy = false;
  state.deleteBusy = false;
  state.dialogOpener = null;
  state.renderedDay = null;
  els.searchInput.value = '';
  els.taskTitle.value = '';
  els.taskDescription.value = '';
  els.taskDue.value = '';
  els.taskAssignee.dataset.ready = '';
  els.addError.hidden = true;
  els.taskTitle.removeAttribute('aria-invalid');
  els.editError.hidden = true;
  els.deleteConfirm.hidden = true;
  els.deleteStart.hidden = false;
  els.boardError.hidden = true;
  state.boardErrorKind = null;
  els.taskDialog.close();
  els.board.dataset.mobileStatus = 'todo';
  updateFilterButtons();
  setMobileStatus('todo');
  applyView('board');
}

function showLoginView({ message = '', focus = false } = {}) {
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  els.boot.hidden = true;
  els.appView.hidden = true;
  els.loginView.hidden = false;
  document.title = t('title.login');
  setLoginError(message);
  els.loginSubmit.disabled = false;
  els.loginSubmit.textContent = t('login.submit');
  loadRoster();
  if (focus) {
    window.requestAnimationFrame(() => els.loginName.focus());
  }
}

function handleSessionExpired() {
  if (!state.user) return;
  state.user = null;
  resetAppState();
  showLoginView({
    message: t('login.expired'),
    focus: true,
  });
}

function enterApp() {
  els.boot.hidden = true;
  els.loginView.hidden = true;
  els.appView.hidden = false;
  updateToday();
  applyView(viewFromHash());
  updateFilterButtons();
  setMobileStatus('todo');
  renderMe();
  syncMemberOptions({ initial: true });
  showLoading();
  window.requestAnimationFrame(() => els.main.focus({ preventScroll: true }));
  fetchTasks({ initial: true });
}

async function setTaskStatus(task, status) {
  if (state.taskBusy.has(task.id)) return;
  state.taskBusy.add(task.id);
  try {
    const data = await api(`/api/tasks/${encodeURIComponent(task.id)}`, {
      method: 'PATCH',
      body: { status },
    });
    upsertTask(data.task);
    setMobileStatus(status);
    renderBoard();
    showToast(
      status === 'done'
        ? t('toast.status.done')
        : status === 'doing'
          ? t('toast.status.doing')
          : t('toast.status.todo'),
    );
  } catch (error) {
    if (error.status === 401) {
      handleSessionExpired();
      return;
    }
    if (error.status === 404) {
      state.tasks = state.tasks.filter((candidate) => candidate.id !== task.id);
      renderBoard();
      showToast(t('toast.deletedByTeammate'));
      return;
    }
    renderBoard();
    showToast(error.message);
  } finally {
    state.taskBusy.delete(task.id);
  }
}

function openTaskDialog(task, opener, { focusDetails = false } = {}) {
  state.dialogOpener = opener ? { id: task.id, action: opener.dataset.action || 'open' } : null;
  els.editTitle.value = task.title;
  setSelectOptions(els.editAssignee, t('assign.unassigned'), task.assigneeId || '');
  els.editDue.value = task.dueDate || '';
  els.editNotes.value = task.notes || '';
  for (const radio of els.editForm.querySelectorAll('input[name="edit-status"]')) {
    radio.checked = radio.value === task.status;
  }
  const creator = memberById(task.createdById);
  els.editMeta.textContent = creator
    ? t('dialog.meta.by', {
        name: creator.name,
        date: formatDateLong(task.createdAt),
      })
    : t('dialog.meta.on', { date: formatDateLong(task.createdAt) });
  setEditError('');
  els.editError.hidden = true;
  els.deleteConfirm.hidden = true;
  els.deleteStart.hidden = false;
  els.editTitle.removeAttribute('aria-invalid');
  setBusy(els.editSave, false, t('busy.saving'), t('dialog.save'));
  setBusy(els.deleteYes, false, t('busy.deleting'), t('dialog.deleteAll'));
  document.body.classList.add('dialog-open');
  els.taskDialog.showModal();
  window.requestAnimationFrame(() => {
    const target = focusDetails ? els.editNotes : els.editTitle;
    target.focus({ preventScroll: true });
  });
}

function closeTaskDialog() {
  if (els.taskDialog.open) els.taskDialog.close();
}

function revealTaskIfHidden(task) {
  if (taskMatchesView(task)) return false;
  state.filter = 'all';
  state.query = '';
  els.searchInput.value = '';
  updateFilterButtons();
  return true;
}

function focusTaskControl(taskId, action = 'open') {
  const selector = `[data-task-id="${CSS.escape(taskId)}"] [data-action="${action}"]`;
  const control = els.board.querySelector(selector);
  if (control && control.offsetParent !== null) {
    control.focus({ preventScroll: true });
    return true;
  }
  return false;
}

function handleBoardClick(event) {
  const control = event.target.closest('[data-action]');
  if (!control || !els.board.contains(control)) return;
  const card = control.closest('[data-task-id]');
  if (!card) return;
  const task = state.tasks.find((candidate) => candidate.id === card.dataset.taskId);
  if (!task) return;

  switch (control.dataset.action) {
    case 'open':
      openTaskDialog(task, control);
      break;
    case 'details':
      openTaskDialog(task, control, { focusDetails: true });
      break;
    case 'toggle':
      setTaskStatus(task, control.checked ? 'done' : 'todo');
      break;
    case 'start':
      setTaskStatus(task, 'doing');
      break;
    case 'reopen':
      setTaskStatus(task, 'todo');
      break;
    default:
      break;
  }
}

els.loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const cleaned = cleanName(els.loginName.value);
  if (cleaned.error) {
    setLoginError(cleaned.error);
    els.loginName.focus();
    return;
  }
  setLoginError('');
  setBusy(els.loginSubmit, true, t('login.opening'), t('login.submit'));
  try {
    const data = await api('/api/login', {
      method: 'POST',
      body: { name: cleaned.name },
    });
    state.user = data.user;
    state.members = data.members;
    els.loginName.value = '';
    enterApp();
  } catch (error) {
    setLoginError(error.message);
    els.loginName.focus();
  } finally {
    setBusy(els.loginSubmit, false, t('login.opening'), t('login.submit'));
  }
});

els.loginName.addEventListener('input', () => {
  if (!els.loginError.hidden) setLoginError('');
});

for (const button of els.langToggles) {
  button.addEventListener('click', () => {
    applyLanguage(state.lang === 'fa' ? 'en' : 'fa');
  });
}

els.themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    window.localStorage.setItem(THEME_KEY, next);
  } catch {
    // The theme still applies for this page view when storage is unavailable.
  }
});

els.switchUser.addEventListener('click', async () => {
  els.switchUser.disabled = true;
  try {
    await api('/api/logout', { method: 'POST' });
    state.user = null;
    resetAppState();
    showLoginView({ focus: true });
  } catch (error) {
    showToast(error.message);
  } finally {
    els.switchUser.disabled = false;
  }
});

els.filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    state.filter = button.dataset.filter;
    updateFilterButtons();
    renderBoard();
  });
});

els.searchInput.addEventListener('input', () => {
  state.query = els.searchInput.value;
  renderBoard();
});

els.statusTabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setMobileStatus(button.dataset.status);
  });
});

els.board.addEventListener('click', handleBoardClick);

els.boardRetry.addEventListener('click', async () => {
  els.boardRetry.disabled = true;
  els.boardError.hidden = true;
  if (!state.hasLoaded) showLoading();
  await fetchTasks({ initial: !state.hasLoaded });
  els.boardRetry.disabled = false;
});

els.emptyAction.addEventListener('click', () => {
  if (els.emptyAction.dataset.action === 'focus-add') {
    goToView('new', { focusTitle: true });
  } else {
    state.filter = 'all';
    state.query = '';
    els.searchInput.value = '';
    updateFilterButtons();
    renderBoard();
    els.searchInput.focus();
  }
});

els.addForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (state.addBusy) return;
  const cleaned = cleanTitle(els.taskTitle.value);
  if (cleaned.error) {
    setAddError(cleaned.error);
    els.taskTitle.focus();
    return;
  }
  setAddError('');
  state.addBusy = true;
  setBusy(els.addSubmit, true, t('busy.adding'), t('create.submit'));
  try {
    const data = await api('/api/tasks', {
      method: 'POST',
      body: {
        title: cleaned.title,
        notes: els.taskDescription.value,
        assigneeId: els.taskAssignee.value || null,
        dueDate: els.taskDue.value || null,
      },
    });
    upsertTask(data.task);
    const hidden = revealTaskIfHidden(data.task);
    setMobileStatus('todo');
    els.taskTitle.value = '';
    els.taskDescription.value = '';
    els.taskDue.value = '';
    renderBoard();
    goToView('board');
    const focused = focusTaskControl(data.task.id, 'open');
    if (!focused) els.main.focus({ preventScroll: true });
    showToast(
      hidden ? t('toast.taskAddedReset') : t('toast.taskAdded'),
    );
  } catch (error) {
    if (error.status === 401) {
      handleSessionExpired();
      return;
    }
    setAddError(error.message);
  } finally {
    state.addBusy = false;
    setBusy(els.addSubmit, false, t('busy.adding'), t('create.submit'));
  }
});

els.taskTitle.addEventListener('input', () => {
  if (!els.addError.hidden) setAddError('');
});

els.taskDescription.addEventListener('input', () => {
  if (!els.addError.hidden) setAddError('');
});

els.editForm.addEventListener('input', () => {
  if (!els.editError.hidden) {
    els.editError.hidden = true;
    els.editError.textContent = '';
  }
});

els.editForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (state.editBusy) return;
  const id = state.dialogOpener && state.dialogOpener.id;
  if (!id) return;
  const cleaned = cleanTitle(els.editTitle.value);
  if (cleaned.error) {
    setEditError(cleaned.error);
    els.editTitle.focus();
    return;
  }
  const statusInput = els.editForm.querySelector('input[name="edit-status"]:checked');
  const status = statusInput ? statusInput.value : 'todo';
  setEditError('');
  state.editBusy = true;
  setBusy(els.editSave, true, t('busy.saving'), t('dialog.save'));
  setBusy(els.deleteYes, true, t('busy.deleting'), t('dialog.deleteAll'));
  try {
    const data = await api(`/api/tasks/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: {
        title: cleaned.title,
        assigneeId: els.editAssignee.value || null,
        dueDate: els.editDue.value || null,
        notes: els.editNotes.value,
        status,
      },
    });
    upsertTask(data.task);
    const hidden = revealTaskIfHidden(data.task);
    closeTaskDialog();
    setMobileStatus(data.task.status);
    renderBoard();
    const focused = focusTaskControl(data.task.id, 'open');
    if (!focused) els.main.focus({ preventScroll: true });
    showToast(hidden ? t('toast.taskSavedReset') : t('toast.taskSaved'));
  } catch (error) {
    if (error.status === 401) {
      handleSessionExpired();
      return;
    }
    if (error.status === 404) {
      state.tasks = state.tasks.filter((candidate) => candidate.id !== id);
      closeTaskDialog();
      renderBoard();
      showToast(t('toast.deletedByTeammate'));
      return;
    }
    setEditError(error.message);
  } finally {
    state.editBusy = false;
    setBusy(els.editSave, false, t('busy.saving'), t('dialog.save'));
    setBusy(els.deleteYes, false, t('busy.deleting'), t('dialog.deleteAll'));
  }
});

els.editCancel.addEventListener('click', closeTaskDialog);
els.dialogClose.addEventListener('click', closeTaskDialog);

els.taskDialog.addEventListener('click', (event) => {
  if (event.target === els.taskDialog) closeTaskDialog();
});

els.taskDialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  const opener = state.dialogOpener;
  state.dialogOpener = null;
  state.editBusy = false;
  state.deleteBusy = false;
  els.deleteConfirm.hidden = true;
  els.deleteStart.hidden = false;
  els.editError.hidden = true;
  els.editError.textContent = '';
  if (opener) {
    const restored = focusTaskControl(opener.id, opener.action);
    if (!restored && els.appView.hidden === false) {
      els.main.focus({ preventScroll: true });
    }
  }
});

els.deleteStart.addEventListener('click', () => {
  els.editError.hidden = true;
  els.deleteConfirm.hidden = false;
  els.deleteStart.hidden = true;
  els.deleteCancel.focus();
});

els.deleteCancel.addEventListener('click', () => {
  els.deleteConfirm.hidden = true;
  els.deleteStart.hidden = false;
  els.deleteStart.focus();
});

els.deleteYes.addEventListener('click', async () => {
  if (state.deleteBusy) return;
  const id = state.dialogOpener && state.dialogOpener.id;
  if (!id) return;
  state.deleteBusy = true;
  setBusy(els.deleteYes, true, t('busy.deleting'), t('dialog.deleteAll'));
  setBusy(els.editSave, true, t('busy.saving'), t('dialog.save'));
  try {
    await api(`/api/tasks/${encodeURIComponent(id)}`, { method: 'DELETE' });
    state.tasks = state.tasks.filter((candidate) => candidate.id !== id);
    closeTaskDialog();
    renderBoard();
    els.main.focus({ preventScroll: true });
    showToast(t('toast.taskDeleted'));
  } catch (error) {
    if (error.status === 401) {
      handleSessionExpired();
      return;
    }
    if (error.status === 404) {
      state.tasks = state.tasks.filter((candidate) => candidate.id !== id);
      closeTaskDialog();
      renderBoard();
      showToast(t('toast.deletedByTeammate'));
      return;
    }
    setEditError(error.message);
    els.deleteConfirm.hidden = true;
    els.deleteStart.hidden = false;
  } finally {
    state.deleteBusy = false;
    setBusy(els.deleteYes, false, t('busy.deleting'), t('dialog.deleteAll'));
    setBusy(els.editSave, false, t('busy.saving'), t('dialog.save'));
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && state.user && !state.pollInFlight) {
    fetchTasks();
  }
});

window.addEventListener('hashchange', handleRouteChange);
window.addEventListener('popstate', handleRouteChange);

async function init() {
  initLanguage();
  initTheme();
  updateToday();
  try {
    const data = await api('/api/me');
    state.user = data.user;
    state.members = data.members;
    enterApp();
  } catch (error) {
    if (error.status === 401) {
      showLoginView();
    } else {
      showLoginView({ message: error.message });
    }
  }
}

init();
