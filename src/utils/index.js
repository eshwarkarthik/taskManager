// 1. Use the below util only when a card is dragged in between two cards or a list is dragged in between two lists.
// 2. Let us say we have 3 cards Card A, Card B, Card C and we want to move Card A in between Card B and Card C then
// firstPosition refers to Card B and secondPosition refers to Card C similarly for lists also.

const getUpdatedPosition = (firstPosition, secondPosition) => {
  const averageOfTwoPositions = (firstPosition + secondPosition) / 2
  return averageOfTwoPositions
}

export default getUpdatedPosition
