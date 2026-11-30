import {
  Balance,
  Expense,
  Participant,
  Settlement,
} from "@/types";

export function calculateBalances(
  participants: Participant[],
  expenses: Expense[]
): Balance[] {
  const paidMap = new Map<string, number>();
  const shareMap = new Map<string, number>();

  participants.forEach((participant) => {
    paidMap.set(participant.id, 0);
    shareMap.set(participant.id, 0);
  });

  expenses.forEach((expense) => {
    paidMap.set(
      expense.payerId,
      (paidMap.get(expense.payerId) ?? 0) + expense.amount
    );

    if (!expense.beneficiaryIds.length) return;

    const share = expense.amount / expense.beneficiaryIds.length;

    expense.beneficiaryIds.forEach((participantId) => {
      shareMap.set(
        participantId,
        (shareMap.get(participantId) ?? 0) + share
      );
    });
  });

  return participants.map((participant) => {
    const paid = paidMap.get(participant.id) ?? 0;
    const share = shareMap.get(participant.id) ?? 0;

    return {
      participantId: participant.id,
      name: participant.name,
      paid,
      share,
      balance: paid - share,
    };
  });
}

export function simplifyDebts(
  balances: Balance[]
): Settlement[] {
  const EPSILON = 0.01;

  const creditors = balances
    .filter((person) => person.balance > EPSILON)
    .map((person) => ({
      id: person.participantId,
      name: person.name,
      amount: person.balance,
    }))
    .sort((a, b) => b.amount - a.amount);

  const debtors = balances
    .filter((person) => person.balance < -EPSILON)
    .map((person) => ({
      id: person.participantId,
      name: person.name,
      amount: Math.abs(person.balance),
    }))
    .sort((a, b) => b.amount - a.amount);

  const settlements: Settlement[] = [];

  let debtorIndex = 0;
  let creditorIndex = 0;

  while (
    debtorIndex < debtors.length &&
    creditorIndex < creditors.length
  ) {
    const debtor = debtors[debtorIndex];
    const creditor = creditors[creditorIndex];

    const amount = Math.min(debtor.amount, creditor.amount);

    if (amount > EPSILON) {
      settlements.push({
        fromId: debtor.id,
        fromName: debtor.name,
        toId: creditor.id,
        toName: creditor.name,
        amount,
      });
    }

    debtor.amount -= amount;
    creditor.amount -= amount;

    if (debtor.amount <= EPSILON) {
      debtorIndex++;
    }

    if (creditor.amount <= EPSILON) {
      creditorIndex++;
    }
  }

  return settlements;
}
