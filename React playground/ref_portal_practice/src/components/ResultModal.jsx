import React from 'react'

function ResultModal({timerExpired}) {
  return (
    <>
    <dialog open>
        <p>{timerExpired ? 'You lost!' : ''}</p>
        <form method="dialog">
            <button>Close</button>
        </form>
    </dialog>
    </>
  )
}

export default ResultModal