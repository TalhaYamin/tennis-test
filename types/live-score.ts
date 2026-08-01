export type LiveScore = {
  playerOne: string;
  playerTwo: string;
  playerOneCountry: string;
  playerTwoCountry: string;
  score: string;
  set: string;
  status: "LIVE" | "ENDED" | "SCHEDULED";
  date: string;
};
