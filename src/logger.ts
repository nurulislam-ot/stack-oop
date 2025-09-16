interface LogTransport {
  log(message: string): void
}

class ConsoleTransport implements LogTransport {
  log(message: string): void {
    console.log(message)
  }
}

class FileTransport implements LogTransport {
  log(message: string): void {}
}
