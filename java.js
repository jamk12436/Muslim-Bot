
const TelegramBot= Require("node-telegram-bot-api");
// const fs =require("fs")

const token = "8238858841:AAGSZEdH6Mcgr7Kpp_QOTC63_Aullk7H5L4";

const bot = new TelegramBot(token,{polling: true});



bot.onText(/\/start(.+)/, (msg, match) => {
    const chatId =msg.chat.id;
    bot.sendMessage(chatId, "Привет! Я простой бот.");
})

bot.on("message", (msg) => {
    const chatId =msg.chat.id;
    const resp = match [ 1 ] ;
    bot.sendMessage(chatId, "Вы написали:" + msg.text);
})

bot.on('message', (msg) => {

var Hi = "hi";
if (msg.text.toString().toLowerCase().indexOf(Hi) === 0) {
bot.sendMessage(msg.chat.id,"Ваше сообщение получено");
}

});
 
