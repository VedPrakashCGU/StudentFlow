import * as mock1 from './mock1'
import * as mock2 from './mock2'
import * as mock3 from './mock3'
import * as mock4 from './mock4'
import * as mock5 from './mock5'
import * as mock6 from './mock6'
import * as mock7 from './mock7'
import * as mock8 from './mock8'
import * as mock9 from './mock9'
import * as mock10 from './mock10'

const mocks = {
  1: mock1,
  2: mock2,
  3: mock3,
  4: mock4,
  5: mock5,
  6: mock6,
  7: mock7,
  8: mock8,
  9: mock9,
  10: mock10
}

export const getAptitudeQuestions = (mockNum) => {
  return mocks[mockNum]?.aptitudeQuestions || []
}

export const getVerbalQuestions = (mockNum) => {
  return mocks[mockNum]?.verbalQuestions || []
}

export const getCodingQuestions = (mockNum) => {
  return mocks[mockNum]?.codingQuestions || []
}
