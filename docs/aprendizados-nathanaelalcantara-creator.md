# Aprendizados - Nathanael

## O que fiz
Estudei e testei o bloqueio de horário: o app impede duas reservas no mesmo espaço, no mesmo dia e em horários que se sobrepõem.

## O que aprendi
- Que o app busca as reservas do mesmo espaço e dia e compara os intervalos de horário.
- A regra de sobreposição: dois intervalos conflitam quando um começa antes de o outro terminar.
- Que uma reserva que começa exatamente quando outra termina é permitida (14:00 às 16:00 e 16:00 às 18:00).
- Como validar data e horário antes de salvar.

## Dificuldade
Pensar em todos os casos de conflito (horário igual, parcial ou dentro de outro) e testar com duas contas diferentes.
