class AppErorr extends Error {
  constructor(s, m) {
    super(m);
    this.status = s;
    this.isOperational = true; //بتساعدني اواي اتعامل مع الاخطاء
  }
}

module.exports = AppErorr;
