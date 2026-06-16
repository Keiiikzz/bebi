const text = `My Dearest Karylle,

There was a time when I thought I would never write a letter like this.

Not because I didn't have someone to write it for, but because I genuinely believed I would never meet a person who could make me feel the things I'm feeling right now.

There was a version of me who almost gave up on the idea of finding someone who would understand me completely. A version of me who thought love was something beautiful that only happened to other people.

But then you happened.

And suddenly, everything I thought I knew about love became wrong.

You know what's funny?

This letter was supposed to be about your birthday.

But as I sit here writing, I realize that this isn't really about your birthday at all.

It's about the girl who unknowingly changed my life.

It's about the girl who became my favorite notification.

My favorite voice.

My favorite smile.

My favorite person.

It's about the girl who turned ordinary days into memories that I never want to forget.

Do you remember when I asked you what song you wanted for our wedding?

Without hesitation, you answered, "Those Eyes."

At first, I thought you simply liked the song.

But the more I listened to it, the more I understood.

Because the song isn't really about grand gestures.

It's about the little things.

The quiet moments.

The small details.

The things that seem ordinary to everyone else but mean everything to the person in love.

And that's exactly what happened to me.

I fell in love with your little things.

The way you talk.

The way you laugh.

The way you get excited over things you love.

The way you tell stories.

The way you make me feel like I'm home.

Then I remembered our first meeting.

That night when we sat together and looked at the moon.

You probably didn't notice, but while we were looking at the sky, I was secretly looking at my future.

And my future looked a lot like you.

I kept wondering what life would be like if I got the chance to love you for years.

What life would be like if one day I got to call you my wife.

What life would be like if all the dreams we talked about actually came true.

Back then, those thoughts felt impossible.

Today, they feel like goals.

Because of you.

You didn't just become someone I love.

You became someone I pray for.

Someone I work hard for.

Someone I want beside me when life gets difficult.

Someone I want to celebrate with when life gets beautiful.

Before you came into my life, I was surviving.

After you came into my life, I started living.

You changed my perspective on love.

You showed me that real love isn't about perfection.

It's about choosing each other every day.

And if there's one thing I know for sure, it's this:

I will never regret choosing you.

Not on your good days.

Not on your difficult days.

Not when life is easy.

Not when life is hard.

Because every version of you is worth loving.

Your strengths.

Your flaws.

Your dreams.

Your fears.

Your successes.

Your struggles.

I love all of it.

I love all of you.

And if there is one thing I hope you remember from this letter, it's this:

You are not just my girlfriend.

You are one of the greatest blessings God has ever given me.

You are the answer to so many prayers I never even realized I was making.

You are the reason why I believe beautiful things still happen in this world.

And maybe that's why "Those Eyes" reminds me so much of us.

Because every time I look into your eyes, I see more than the person I love.

I see my favorite future.

A future filled with trust.

A future filled with growth.

A future filled with happiness.

A future filled with us.

So before this letter ends, let me tell you something I've been wanting to say.

If I were given a thousand lifetimes...

I would still look for you.

If I were given a thousand choices...

I would still choose you.

And if I were given the chance to start my life all over again...

I would still fall in love with you.

Again.

And again.

And again.

Happy Birthday, my precious girl.

Thank you for existing.

Thank you for staying.

Thank you for loving me.

And thank you for making me realize that the best thing that ever happened to me wasn't a moment.

It was meeting you.

I love you more than words could ever explain.

And wala nang makakatalo sa pagmamahalan natin.

Tayo 'to eh.

Forever.

ILY ❤️`;


const paragraph = [...text];
let i = 0;

function dashOut() {
  const container = document.querySelector(".textCont");
  if (!container) return;

  if (i >= paragraph.length) return;

  container.textContent += paragraph[i];
  i++;

  setTimeout(dashOut, getDelay(paragraph[i - 1]));
}

/* 💙 BALANCED ROMANTIC SPEED */
function getDelay(char) {
  if (!char) return 0;

  // 💔 emotional pauses (slow)
  if (char === "." || char === "!" || char === "?") {
    return 1100;
  }

  if (char === ",") {
    return 650;
  }

  if (char === "\n") {
    return 900;
  }

  // 💭 slightly faster normal typing
  if (char === " ") {
    return 70;
  }

  // ✍️ normal letters (faster but still soft)
  return Math.floor(Math.random() * 70) + 45;
}

function startFromBegin() {
  const container = document.querySelector(".textCont");
  if (container) container.textContent = "";

  i = 0;
  dashOut();
}

startFromBegin();