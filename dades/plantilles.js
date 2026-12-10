/* ==========================================================================
   MESSAGE TEMPLATES (section “If you received one”)
   --------------------------------------------------------------------------
   grup: "grup-xat"  → to stop it spreading in a group
         "victima"   → to talk to the person affected
         "adult"     → to tell an adult or the school
   “quan”: short sentence explaining when to use it (optional).
   Words in [SQUARE BRACKETS] must be replaced before sending.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.plantilles = [
  {
    grup: "grup-xat",
    titol: "To stop it in the group",
    quan: "Send it to the same group where it appeared. Don’t quote or reply to the message with the image.",
    text: "Please don’t forward this image. It’s a deepfake: a fake intimate image of a real person, made without their consent. Sharing it hurts them and can be a crime. Delete it and report it in the app. Thanks."
  },
  {
    grup: "grup-xat",
    titol: "Short version",
    quan: "When the group is moving fast and it needs to stop right away.",
    text: "Stop it here. Don’t forward it or comment on it: it’s a fake intimate image of someone who didn’t give permission. Let’s delete it and report it."
  },
  {
    grup: "grup-xat",
    titol: "To the group admin",
    quan: "Privately, to whoever can delete messages or remove people.",
    text: "Hi. In the group [GROUP NAME] someone has shared a fake intimate image of a person. Can you delete the message, remove whoever sent it and remind the group that it mustn’t be forwarded? I’ve already reported it in the app."
  },
  {
    grup: "grup-xat",
    titol: "If someone replies “it’s just a joke”",
    quan: "To reply without getting into an argument.",
    text: "It’s not a joke: this is a real person and it could ruin their day, their school year or their job. If you wouldn’t like someone to do this to you, don’t share it."
  },
  {
    grup: "victima",
    titol: "To let her know, gently",
    quan: "If you think she doesn’t know and you are close enough. Consider whether it would be better coming from someone closer to her.",
    text: "Hi, [NAME]. I wanted to let you know, gently: I’ve seen that a fake image of you is going around on [WHERE]. I haven’t shared it and I won’t. I know it’s not your fault. If you want, I can tell you where and when I saw it so you can report it, and I’ll be there for whatever you need."
  },
  {
    grup: "victima",
    titol: "To offer support",
    quan: "If she already knows. Don’t ask her for details or to show you anything.",
    text: "I’m here for you. What they’ve done to you is violence and it’s not your fault. You don’t need to reply now. Whenever you want, I’ll help you report it or find support. 016 is free and doesn’t show up on the phone bill."
  },
  {
    grup: "adult",
    titol: "To tell a teacher or a trusted adult",
    quan: "When minors are involved or it is happening at school, university or work.",
    text: "Hi, [NAME]. I need to tell you something important: fake intimate images of a classmate, made with AI, are going around on [GROUP OR NETWORK]. I haven’t saved or forwarded them. I think the school’s protocol needs to be activated and the police informed. I can tell you where and when I saw them."
  }
];
