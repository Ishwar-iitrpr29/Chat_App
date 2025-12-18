import amqp from 'amqplib';
import dotenv from 'dotenv';

dotenv.config();

let channel : amqp.Channel;

export const startSendOtpConsumer= async() => {
    try {
        const connection = await amqp.connect({
            protocol : "amqp",
            hostname : process.env.Rabbitmq_Host,
            port : 5672,
            username : process.env.Rabbitmq_Username,
            password : process.env.Rabbitmq_Password
        });

        channel = await connection.createChannel();

        const queueName = "send-otp";

        await channel.assertQueue(queueName,{durable : true});

        console.log("❤️Mail service comnsumer started , listening for otp emails");

        channel.consume(queueName, async(msg)=>{
            if (msg){
                try {

                }
                catch (errore){
                    
                }
            }
        })

    }
    catch(error){
        console.log("failed to connect to rabbitMQ Consumer ", error);
    }
}