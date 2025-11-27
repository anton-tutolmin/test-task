const MATRIX_WIDTH = 10;
const MATRIX_HEIGHT = 10;
const MATRIX_MAX_VALUE = 100;
const MATRIX_MIN_VALUE = -100;

const PAD_CONFIG = {
  valuePad: Math.max(String(MATRIX_MAX_VALUE).length, String(MATRIX_MIN_VALUE).length) + 1,
  minElementInRowPad: 22,
  rowWithMinElementPad: 33,
  minElementToChangeCountPad: 32,
}

const generateRandomNumber = () => {
  return Math.floor(Math.random() * (MATRIX_MAX_VALUE - MATRIX_MIN_VALUE + 1)) + MATRIX_MIN_VALUE;
}

class RandomMatrixRow {
  #values;
  #minValue;
  #minValueToChangeCount;

  constructor(width, valueRandomizer) {
    this.#values = Array.from({ length: width }, () => valueRandomizer());
    this.#calculateMinValue();
    this.#calculateMinValueToChangeCount();
  }

  #calculateMinValueToChangeCount() {
    let changes = 0;
    let currentSequenceLength = 0;
    let currentSign = null;

    for (const value of this.#values) {
      const sign = value >= 0 ? 1 : 0;
      
      if (sign === currentSign) {
        currentSequenceLength++;
      } else {
        if (currentSequenceLength >= 3) {
          changes += Math.floor(currentSequenceLength / 3);
        }

        currentSign = sign;
        currentSequenceLength = 1;
      }
    }

    if (currentSequenceLength >= 3) {
      changes += Math.floor(currentSequenceLength / 3);
    }

    this.#minValueToChangeCount = changes;
  }

  #calculateMinValue() {
    this.#minValue = this.#values.reduce((min, value) => value < min ? value : min, Infinity);
  }

  getMinValue() {
    return this.#minValue;
  }

  getMinValueToChangeCount() {
    return this.#minValueToChangeCount;
  }

  toString() {
    return this.#values.map(value => String(value).padStart(PAD_CONFIG.valuePad)).join('');
  }
}


class RandomMatrix {
  #rows;
  #width;

  constructor(width, height) {
    this.#width = width;
    this.#rows = Array.from({ length: height }, () => new RandomMatrixRow(width, generateRandomNumber));
  }

  toString() {
    const header = String('Строка').padStart(PAD_CONFIG.valuePad * this.#width)
      + String('Минимальный элемент').padStart(PAD_CONFIG.minElementInRowPad)
      + String('Строка с минимальным элементом').padStart(PAD_CONFIG.rowWithMinElementPad)
      + String('Необходимо поменять элементов').padStart(PAD_CONFIG.minElementToChangeCountPad)
      + '\n';

    const rowMinValues = this.#rows.map(row => row.getMinValue());
    const rowIndexWithMinValue = rowMinValues.reduce((minIndex, value, index) => value < rowMinValues[minIndex] ? index : minIndex, 0);

    const rows = this.#rows.map((row, index) =>
      row.toString()
      + String(rowMinValues[index]).padStart(PAD_CONFIG.minElementInRowPad)
      + (index === rowIndexWithMinValue ? String('*') : String('')).padStart(PAD_CONFIG.rowWithMinElementPad)
      + String(row.getMinValueToChangeCount()).padStart(PAD_CONFIG.minElementToChangeCountPad)
    ).join('\n');

    return header + rows;
  }
}

const matrix = new RandomMatrix(MATRIX_WIDTH, MATRIX_HEIGHT);
matrix.toString();
