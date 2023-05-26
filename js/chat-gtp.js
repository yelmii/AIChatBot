function sendAPIRequest(messages) {
  var html = "";
  const data = {
    model: "gpt-3.5-turbo",
    temperature: 1,
    n: 1,
    messages: [{ role: "user", content: messages }],
  };

  $.ajax({
    url: "https://api.openai.com/v1/chat/completions",
    method: "POST",
    headers: {
      Authorization: `***REMOVED***`,
      "Content-Type": "application/json",
    },
    data: JSON.stringify(data),
  }).then(function (response) {
    console.log($("#MessageWrap").height());
    FnCreatChat(false, response.choices[0].message.content);
    $("#MessageScrollWrap").scrollTop($("#MessageWrap").height());
  });
}
function startChat(id) {
  var message = $(id).val();
  if (message == "" || message == null) {
    $(id).val("");
  } else {
    FnCreatChat(true, message);
    $(id).val("");
    $("#MessageScrollWrap").scrollTop($("#MessageWrap").height());
    sendAPIRequest(message);
  }
}
function FnCreatChat(isUser, message) {
  var html = "";
  if (isUser) {
    html = `<li class="user">
                    <p class="user text-wrap">
                        ${message}
                    </p>
                </li>`;
  } else if (!isUser) {
    html = `<li class="bot">
                    <div class="profile-wrap">
                        <div class="img-wrap">
                            <img src="" alt="">
                        </div>
                        <span>Ai챗봇</span>
                    </div>
                    <p id="chatbot" class="chat text-wrap">
                        ${message}
                    </p>
                </li>`;
  }
  $("#MessageWrap").append(html);
}

$("#sendText").on("keyup", function (key) {
  if (key.keyCode == 13) {
    startChat("#sendText");
    $("#MessageScrollWrap").scrollTop($("#MessageWrap").height());
  }
});
