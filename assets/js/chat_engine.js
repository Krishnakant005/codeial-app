class ChatEngine {
  constructor(chatBoxId, userName, userEmail) {
    this.chatBox = $(`#${chatBoxId}`);
    this.userName = userName;
    this.userEmail = userEmail;

    this.messageList = $("#chat-message-list");
    this.messageInput = $("#chat-input");
    this.sendButton = $("#send-button");

    this.socket = io.connect("http://localhost:5000");

    // UI events
    this.chatUIHandler();

    // Socket events
    if (this.userEmail) {
      this.connectionHandler();
    }
  }

  chatUIHandler() {
    this.chatBox.on("click", "#chat-minimize", () => {
      this.chatBox.addClass("minimized");
    });

    $("#chat-toggle").on("click", () => {
      this.chatBox.toggleClass("minimized");
    });
  }

  connectionHandler() {
    const self = this;

    // Connected
    self.socket.on("connect", function () {
      console.log("Connected to Chat Server");

      self.socket.emit("join_room", {
        user_name: self.userName,
        user_email: self.userEmail,
        chatroom: "codeial",
      });
    });

    // User joined
    self.socket.on("user_joined", function (data) {
      console.log(`${data.user_name} joined the room`);
    });

    // Receive message
    self.socket.on("receive_message", function (data) {
      let messageType =
        data.user_email === self.userEmail ? "self-message" : "other-message";

      let newMessage = $("<li>");

      newMessage.addClass(messageType);

      newMessage.append(
        $("<span>", {
          class: "message-text",
          text: data.message,
        }),
      );

      newMessage.append(
        $("<small>", {
          class: "message-sender",
          text: data.user_name,
        }),
      );

      self.messageList.append(newMessage);

      self.messageList.scrollTop(self.messageList[0].scrollHeight);
    });

    // Send message
    const sendMessage = function () {
      let message = self.messageInput.val().trim();

      if (!message) return;

      self.socket.emit("send_message", {
        message: message,
        user_name: self.userName,
        user_email: self.userEmail,
        chatroom: "codeial",
      });

      self.messageInput.val("");
      self.messageInput.focus();
    };

    self.sendButton.on("click", sendMessage);

    self.messageInput.on("keypress", function (e) {
      if (e.which === 13) {
        e.preventDefault();
        sendMessage();
      }
    });
  }
}
