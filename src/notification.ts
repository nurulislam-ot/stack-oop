interface NotificationServiceI {
  send(message: string, receiver: string): void
}

class PushNotification implements NotificationServiceI {
  send(message: string, receiver: string) {
    console.log(`Notification: ${message}`)
  }
}

class EmailNotification implements NotificationServiceI {
  send(message: string, receiver: string) {
    console.log(`Email sent to ${receiver} with message: ${message}`)
  }
}

class SlackNotification implements NotificationServiceI {
  send(message: string, receiver: string) {
    console.log(`Slack message sent to ${receiver}: ${message}`)
  }
}

class SMSNotification implements NotificationServiceI {
  send(message: string, receiver: string) {
    console.log(`SMS sent to ${receiver} with message: ${message}`)
  }
}

class NotificationManager {
  constructor(private services: NotificationServiceI[]) {}

  broadcast(message: string, receiver: string) {
    this.services.forEach((service) => {
      service.send(message, receiver)
    })
  }
}

const notifier = new NotificationManager([
  new PushNotification(),
  new EmailNotification(),
  new SlackNotification(),
  new SMSNotification(),
])

notifier.broadcast("Hello, World!", "Nur Alarm")
