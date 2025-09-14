import { faker } from '@faker-js/faker'

export const suppliersMock = Array.from({ length: 50 }, () => {
  const numRepresentatives = faker.number.int({ min: 1, max: 5 })

  const representatives = Array.from({ length: numRepresentatives }, () => {
    return {
      id: faker.number.int({ min: 0, max: 10_000_000 }),
      name: faker.company.name(),
      checked: true,
      isWithoutConditionPayment: faker.datatype.boolean(),
    }
  })

  return {
    id: faker.number.int({ min: 0, max: 10_000_000 }),
    name: faker.company.name(),
    checked: true,
    representatives,
  }
})

// export const representatives = Array.from({ length: suppliers.length }, () => {
//   const numRepresentatives = faker.number.int({ min: 1, max: 5 })

//   const array = Array.from({ length: numRepresentatives }, () => {
//     return {
//       id: faker.number.int({ min: 0, max: 10_000_000 }),
//       name: faker.company.name(),
//       checked: true,
//       isWithoutConditionPayment: faker.datatype.boolean(),
//     }
//   })

//   return array
// })
