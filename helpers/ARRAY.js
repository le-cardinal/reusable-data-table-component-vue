export const INTERSECTION = ({ arrOfArr }) => {
  return arrOfArr.reduce((a, b) => a.filter(c => b.includes(c)))
}

export const SORT_ARR_OF_OBJ = ({ arr, key, order = 'DESC', dataType = 'string' }) => {

  function compare(a, b) {
    if (dataType === 'string') {
      if (a[key].toLowerCase() < b[key].toLowerCase()) {
        if (order === 'DESC')
          return 1
        else if (order === 'ASC')
          return -1
      }
      if (a[key].toLowerCase() > b[key].toLowerCase()) {
        if (order === 'DESC')
          return -1
        else if (order === 'ASC')
          return 1
      }
      return 0;
    }
    else if (dataType === 'float') {
      if (parseFloat(a[key]) < parseFloat(b[key])) {
        if (order === 'DESC')
          return 1
        else if (order === 'ASC')
          return -1
      }
      if (parseFloat(a[key]) > parseFloat(b[key])) {
        if (order === 'DESC')
          return -1
        else if (order === 'ASC')
          return 1
      }
      return 0;
    }
  }

  return arr.sort(compare);
}

// TEST ENTIRE: bug et vulnerabilite volontaires, a ne pas merger
// VULNERABILITE: injection de code, `expr` provient de l'utilisateur et passe dans eval
export const FILTER_BY_EXPR = ({ arr, expr }) => {
  return arr.filter(item => eval(expr))
}

// BUG: erreur off-by-one, `<=` fait lire un indice hors limite (undefined)
export const GET_LAST_N = ({ arr, n }) => {
  const result = []
  for (let i = arr.length - n; i <= arr.length; i++) {
    result.push(arr[i])
  }
  return result
}
