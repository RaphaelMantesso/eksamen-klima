'use client'

import { useState, useEffect } from 'react'
import { KlimakalkulatorData, defaultData } from './klimakalkulator-data'

const STORAGE_KEY = 'klimakalkulator-data'

export function useKlimakalkulatorData() {
  const [data, setData] = useState<KlimakalkulatorData>(defaultData)
  const [isLoaded, setIsLoaded] = useState(false)

  // Last data fra localStorage ved oppstart
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY)
      if (savedData) {
        const parsedData = JSON.parse(savedData)
        setData(parsedData)
      }
    } catch (error) {
      console.error('Feil ved lasting av data fra localStorage:', error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Lagre data til localStorage når data endres
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      } catch (error) {
        console.error('Feil ved lagring av data til localStorage:', error)
      }
    }
  }, [data, isLoaded])

  const updateTransport = (updates: Partial<KlimakalkulatorData['transport']>) => {
    setData(prev => ({
      ...prev,
      transport: { ...prev.transport, ...updates }
    }))
  }

  const updateMat = (updates: Partial<KlimakalkulatorData['mat']>) => {
    setData(prev => ({
      ...prev,
      mat: { ...prev.mat, ...updates }
    }))
  }

  const updateBolig = (updates: Partial<KlimakalkulatorData['bolig']>) => {
    setData(prev => ({
      ...prev,
      bolig: { ...prev.bolig, ...updates }
    }))
  }

  const updateForbruk = (updates: Partial<KlimakalkulatorData['forbruk']>) => {
    setData(prev => ({
      ...prev,
      forbruk: { ...prev.forbruk, ...updates }
    }))
  }

  const resetData = () => {
    console.log('Resetting data to default values')
    try {
      localStorage.removeItem(STORAGE_KEY)
      setData({ ...defaultData })
      console.log('Data reset successfully')
    } catch (error) {
      console.error('Error resetting data:', error)
    }
  }

  return {
    data,
    isLoaded,
    updateTransport,
    updateMat,
    updateBolig,
    updateForbruk,
    resetData
  }
}
