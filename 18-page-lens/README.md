# Page Lens

Загрузите папку через chrome://extensions в режиме разработчика.

Isolated Worlds разделяет JavaScript-контексты, DOM остаётся общим. all: initial сбрасывает наследуемые свойства хоста. Open Shadow Root доступен через shadowRoot. return true сохраняет канал асинхронного ответа. runtime.sendMessage адресует контексты расширения, tabs.sendMessage отправляет сообщение во вкладку. На системных страницах content script недоступен, поэтому ошибка перехватывается.
