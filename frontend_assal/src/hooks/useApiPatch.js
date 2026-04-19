import { useState } from 'react'

/**
 * Hook générique pour gérer les opérations PATCH sur une ressource API.
 * Élimine la duplication de la logique patch/changeStatut/saveComment
 * dans tous les composants TableauManager* et TableauRH*.
 *
 * @param {string}   apiUrl    URL de base (ex: '/api/conges')
 * @param {string}   token     Token JWT de l'utilisateur
 * @param {Function} onRefresh Callback appelé après chaque PATCH réussi
 *
 * @returns {object}
 *   - loadingId        : ID de la ligne en cours de traitement
 *   - patch(id, body)  : PATCH générique
 *   - makeStatutChanger(field)  : Crée une fonction (id, val) => PATCH avec loading
 *   - makeCommentSaver(field)   : Crée une fonction (id, val) => PATCH sans loading
 *
 * @example
 *   const { loadingId, makeStatutChanger, makeCommentSaver } =
 *     useApiPatch('/api/conges', user.token, onRefresh)
 *   const changeStatut = makeStatutChanger('statut_manager')
 *   const saveComment  = makeCommentSaver('commentaire_manager')
 */
export function useApiPatch(apiUrl, token, onRefresh) {
  const [loadingId, setLoadingId] = useState(null)

  async function patch(id, payload) {
    await fetch(`${apiUrl}/${id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    })
    onRefresh()
  }

  function makeStatutChanger(field) {
    return async (id, value) => {
      setLoadingId(id)
      await patch(id, { [field]: value })
      setLoadingId(null)
    }
  }

  function makeCommentSaver(field) {
    return async (id, value) => {
      await patch(id, { [field]: value })
    }
  }

  return { loadingId, patch, makeStatutChanger, makeCommentSaver }
}

