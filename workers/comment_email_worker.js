const queue = require('../config/kue.js');

const commentsMailer = require('../mailers/comments_mailer.js');

queue.process("emails", async function (job, done) {
  try {
   console.log(`Processing email job ${job.id} for comment ${job.data._id}`);

    await commentsMailer.newComment(job.data);

    done();
  } catch (err) {
    console.error("Error processing email job:", err);
    done(err);
  }
});