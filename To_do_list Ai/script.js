// 通知使用者
function notifyUser(task, time) {
    if (Notification.permission === "granted") {
        new Notification("代辦提醒", {
            body: `提醒事項：${task}\n時間：${time}`
        });
    }
}

// 設定提醒時間
function scheduleReminder(task, time) {
    const now = new Date();
    const reminderTime = new Date(time);
    const delay = reminderTime - now;

    if (delay > 0) {
        setTimeout(function() {
            notifyUser(task, time);
        }, delay);
    }
}

// 新增代辦事項
function addTodo() {
    const input = document.getElementById('todo-input');
    const timeInput = document.getElementById('todo-time');
    const newTodoText = input.value.trim();
    const reminderTime = timeInput.value;

    if (newTodoText === '') {
        alert('請先輸入代辦事項');
        return;
    }

    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }

    const li = document.createElement('li');
    li.className = 'todo-item';

    const textSpan = document.createElement('span');
    textSpan.textContent = newTodoText;

    const timeSpan = document.createElement('span');
    timeSpan.textContent = reminderTime
        ? `提醒時間：${new Date(reminderTime).toLocaleString()}`
        : '未設定提醒時間';

    li.appendChild(textSpan);
    li.appendChild(timeSpan);

    li.onclick = function() {
        this.classList.toggle('completed');
    };

    li.ondblclick = function() {
        this.remove();
    };

    document.getElementById('todo-list').appendChild(li);

    if (reminderTime) {
        scheduleReminder(newTodoText, reminderTime);
    }

    input.value = '';
    timeInput.value = '';
}