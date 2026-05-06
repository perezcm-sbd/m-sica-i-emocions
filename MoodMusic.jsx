import { useState, useEffect, useRef } from "react";

const SONG_DB = {
  tristesa: [
    { id: 1, title: "Fix You", artist: "Coldplay", genre: "Rock", energy: 3, valence: 5, bpm: 138, helpsImprove: ["tristesa", "soledat"], spotifyId: "7LVHVU3tWfcxj5aiPFEW4Q" },
    { id: 2, title: "Holocene", artist: "Bon Iver", genre: "Indie", energy: 2, valence: 5, bpm: 100, helpsImprove: ["tristesa", "nostàlgia"], spotifyId: "5fy4X4nzPmV7TJCUuPFMHb" },
    { id: 3, title: "Skinny Love", artist: "Birdy", genre: "Indie", energy: 2, valence: 5, bpm: 80, helpsImprove: ["tristesa"], spotifyId: "2zPJRPvtbSMQHc0EIYfrJz" },
    { id: 4, title: "The Scientist", artist: "Coldplay", genre: "Rock", energy: 3, valence: 5, bpm: 75, helpsImprove: ["tristesa", "nostàlgia"], spotifyId: "75JFxkI2RXiU7L9VmCAOiW" },
    { id: 5, title: "Vienna", artist: "Billy Joel", genre: "Pop", energy: 4, valence: 6, bpm: 118, helpsImprove: ["tristesa", "inseguretat"], spotifyId: "4MhZnB1hmkJkN5sS6dEApc" },
    { id: 6, title: "Let Her Go", artist: "Passenger", genre: "Indie", energy: 3, valence: 5, bpm: 74, helpsImprove: ["tristesa", "soledat"], spotifyId: "5tz69p7tJuGPeMGwNTxYuV" },
    { id: 7, title: "Bloom", artist: "The Paper Kites", genre: "Indie", energy: 3, valence: 6, bpm: 90, helpsImprove: ["tristesa"], spotifyId: "6UHsLHbsOBVggBNxJLdk0o" },
    { id: 8, title: "Fade Into You", artist: "Mazzy Star", genre: "Indie", energy: 2, valence: 5, bpm: 75, helpsImprove: ["tristesa"], spotifyId: "4JpLpjAgBxMFHzEqioMIac" },
    { id: 9, title: "Blackbird", artist: "The Beatles", genre: "Rock", energy: 3, valence: 6, bpm: 93, helpsImprove: ["tristesa", "nostàlgia"], spotifyId: "0zU8HFcq3J4qQnWJQE0vjZ" },
    { id: 10, title: "Lua", artist: "Bright Eyes", genre: "Indie", energy: 2, valence: 4, bpm: 78, helpsImprove: ["tristesa"], spotifyId: "1j0EXvJV1zN5cCNYHpEqEb" },
  ],
  ansietat: [
    { id: 11, title: "Weightless", artist: "Marconi Union", genre: "Electrònica", energy: 1, valence: 7, bpm: 60, helpsImprove: ["ansietat", "estrès"], spotifyId: "4Mcs3cZdHIQDhFXbFoiJfu" },
    { id: 12, title: "Clair de Lune", artist: "Claude Debussy", genre: "Clàssica", energy: 1, valence: 7, bpm: 54, helpsImprove: ["ansietat", "estrès"], spotifyId: "2dTcXX5fXMYhF4DaEt0x1q" },
    { id: 13, title: "Gymnopédie No.1", artist: "Erik Satie", genre: "Clàssica", energy: 1, valence: 7, bpm: 60, helpsImprove: ["ansietat"], spotifyId: "5NGtFXVpXSvwunEIGeviY3" },
    { id: 14, title: "Intro", artist: "The xx", genre: "Indie", energy: 2, valence: 6, bpm: 80, helpsImprove: ["ansietat", "estrès"], spotifyId: "4A6Ud3c6s2oHHPSIFhRXXh" },
    { id: 15, title: "Stars", artist: "Haux", genre: "Indie", energy: 2, valence: 6, bpm: 75, helpsImprove: ["ansietat"], spotifyId: "7rrIt4okxLfBjTHVUOvDl1" },
    { id: 16, title: "Breathe (2 AM)", artist: "Anna Nalick", genre: "Pop", energy: 3, valence: 6, bpm: 78, helpsImprove: ["ansietat"], spotifyId: "2gFETYuAKpTaKBp8GjTzih" },
    { id: 17, title: "Float On", artist: "Modest Mouse", genre: "Indie", energy: 5, valence: 7, bpm: 134, helpsImprove: ["ansietat"], spotifyId: "5CzPbBMSZBmFRpItlJ7oRH" },
    { id: 18, title: "Deep Blue Day", artist: "Brian Eno", genre: "Electrònica", energy: 1, valence: 7, bpm: 60, helpsImprove: ["ansietat"], spotifyId: "1TZs9hn3BoEuPZwNVOo0xB" },
    { id: 19, title: "Aqueous Transmission", artist: "Incubus", genre: "Rock", energy: 2, valence: 6, bpm: 58, helpsImprove: ["ansietat", "estrès"], spotifyId: "3bidbhpOYeV8RxcMLfCBqO" },
    { id: 20, title: "River Flows in You", artist: "Yiruma", genre: "Clàssica", energy: 2, valence: 6, bpm: 60, helpsImprove: ["ansietat", "enuig"], spotifyId: "3a1lNhkSLSkpJE4MSHpDu9" },
  ],
  estrès: [
    { id: 21, title: "Here Comes the Sun", artist: "The Beatles", genre: "Rock", energy: 5, valence: 8, bpm: 129, helpsImprove: ["estrès", "fatiga"], spotifyId: "6dGnYIeXmHdcikdzNNDMm2" },
    { id: 22, title: "Sunday Morning", artist: "Maroon 5", genre: "Pop", energy: 4, valence: 7, bpm: 93, helpsImprove: ["estrès"], spotifyId: "7p4vHnYXkxlzvfqeIoSoSS" },
    { id: 23, title: "Three Little Birds", artist: "Bob Marley", genre: "Pop", energy: 5, valence: 9, bpm: 145, helpsImprove: ["estrès"], spotifyId: "6FtGFaB1bHBPGXVBNgN8Tr" },
    { id: 24, title: "Banana Pancakes", artist: "Jack Johnson", genre: "Pop", energy: 4, valence: 8, bpm: 107, helpsImprove: ["estrès", "ansietat"], spotifyId: "0e5X6CmVfSfth5BCbSmMjU" },
    { id: 25, title: "What a Wonderful World", artist: "Louis Armstrong", genre: "Jazz", energy: 3, valence: 9, bpm: 62, helpsImprove: ["estrès"], spotifyId: "29U7stRjqHU6rMiS8BfaI9" },
    { id: 26, title: "Put Your Records On", artist: "Corinne Bailey Rae", genre: "Pop", energy: 5, valence: 8, bpm: 92, helpsImprove: ["estrès"], spotifyId: "3YUHiRiFZ2jXr0NR7kMp50" },
    { id: 27, title: "Garden Song", artist: "Phoebe Bridgers", genre: "Indie", energy: 3, valence: 6, bpm: 70, helpsImprove: ["estrès", "ansietat"], spotifyId: "40dWGsz8Mq5HWO8GNJLG6a" },
    { id: 28, title: "Coffee", artist: "beabadoobee", genre: "Indie", energy: 4, valence: 7, bpm: 100, helpsImprove: ["estrès"], spotifyId: "3t6D6Uk5WkJiMzTYkiJkfR" },
    { id: 29, title: "Easy", artist: "Commodores", genre: "Pop", energy: 4, valence: 8, bpm: 78, helpsImprove: ["estrès"], spotifyId: "4Sfn6pOf93QxUGMgfQ8IVW" },
    { id: 30, title: "Be Here Now", artist: "Ray LaMontagne", genre: "Indie", energy: 4, valence: 7, bpm: 88, helpsImprove: ["estrès"], spotifyId: "1UGD3lW3tDmgZiMFMTYsGE" },
  ],
  enuig: [
    { id: 31, title: "Breathe", artist: "Télépopmusik", genre: "Electrònica", energy: 4, valence: 6, bpm: 98, helpsImprove: ["enuig"], spotifyId: "3UMNEzNqaS3bsRzWKEiZE6" },
    { id: 32, title: "Somewhere Only We Know", artist: "Keane", genre: "Rock", energy: 5, valence: 7, bpm: 138, helpsImprove: ["enuig"], spotifyId: "1wYZJDMEzLMECVo6R5PFNQ" },
    { id: 33, title: "Chasing Cars", artist: "Snow Patrol", genre: "Rock", energy: 4, valence: 6, bpm: 104, helpsImprove: ["enuig"], spotifyId: "6e0jDRL2BZXJHV52MaFhgF" },
    { id: 34, title: "Mad World", artist: "Gary Jules", genre: "Pop", energy: 2, valence: 5, bpm: 88, helpsImprove: ["enuig"], spotifyId: "3JOVTQ5h8HyvI4iUhjJ9KC" },
    { id: 35, title: "River Flows in You", artist: "Yiruma", genre: "Clàssica", energy: 2, valence: 6, bpm: 60, helpsImprove: ["enuig", "estrès"], spotifyId: "3a1lNhkSLSkpJE4MSHpDu9" },
    { id: 36, title: "Breathe Me", artist: "Sia", genre: "Pop", energy: 3, valence: 5, bpm: 76, helpsImprove: ["enuig"], spotifyId: "3z8h0TU7Dzdune1fovyLHP" },
    { id: 37, title: "The Night We Met", artist: "Lord Huron", genre: "Indie", energy: 3, valence: 5, bpm: 117, helpsImprove: ["enuig"], spotifyId: "7AwFCFRRXBV6Wk6yMZbmMR" },
    { id: 38, title: "Slow Dancing in a Burning Room", artist: "John Mayer", genre: "Pop", energy: 3, valence: 5, bpm: 76, helpsImprove: ["enuig"], spotifyId: "5BsEBkzFIvzSB7BKPV9qBq" },
    { id: 39, title: "Hide and Seek", artist: "Imogen Heap", genre: "Pop", energy: 2, valence: 5, bpm: 69, helpsImprove: ["enuig"], spotifyId: "5hkEmpSdQ1IhF7QWMHgqkT" },
    { id: 40, title: "Lost in the Light", artist: "Bahamas", genre: "Indie", energy: 4, valence: 7, bpm: 84, helpsImprove: ["enuig"], spotifyId: "1VhOOQfpQFZeJGdJIioPUO" },
  ],
  soledat: [
    { id: 41, title: "Yellow", artist: "Coldplay", genre: "Rock", energy: 5, valence: 7, bpm: 86, helpsImprove: ["soledat"], spotifyId: "3AJwUDP919kvQ9QcozQPxg" },
    { id: 42, title: "Such Great Heights", artist: "The Postal Service", genre: "Electrònica", energy: 6, valence: 8, bpm: 100, helpsImprove: ["soledat"], spotifyId: "3epZsdFgggkn7KFb2VMCml" },
    { id: 43, title: "Shake It Out", artist: "Florence + The Machine", genre: "Indie", energy: 7, valence: 7, bpm: 92, helpsImprove: ["soledat"], spotifyId: "2APhgdLdgb27bB5lCNjSGt" },
    { id: 44, title: "I Will Survive", artist: "Gloria Gaynor", genre: "Pop", energy: 7, valence: 8, bpm: 117, helpsImprove: ["soledat"], spotifyId: "1NZq0MgKoMziLMCBrp6SK5" },
    { id: 45, title: "A Sky Full of Stars", artist: "Coldplay", genre: "Electrònica", energy: 8, valence: 8, bpm: 124, helpsImprove: ["soledat"], spotifyId: "0b9oOr2ZgvyQu88wzixux9" },
    { id: 46, title: "People Help the People", artist: "Birdy", genre: "Indie", energy: 4, valence: 6, bpm: 75, helpsImprove: ["soledat"], spotifyId: "4xMsAlHYGLhxK5yBbfpFBq" },
    { id: 47, title: "We Found Love", artist: "Rihanna", genre: "Electrònica", energy: 8, valence: 7, bpm: 128, helpsImprove: ["soledat"], spotifyId: "4mHQCIpJJbxdxKlLXEt0yX" },
    { id: 48, title: "Soul Sister", artist: "Train", genre: "Pop", energy: 7, valence: 8, bpm: 96, helpsImprove: ["soledat"], spotifyId: "2WT1pbYjLJciAR26yMebkH" },
    { id: 49, title: "Ribs", artist: "Lorde", genre: "Indie", energy: 5, valence: 5, bpm: 96, helpsImprove: ["soledat"], spotifyId: "3GwkiEHbFXSgaKQTn3zRv9" },
    { id: 50, title: "Life is a Highway", artist: "Tom Cochrane", genre: "Rock", energy: 7, valence: 8, bpm: 102, helpsImprove: ["soledat"], spotifyId: "23MvFTIZJIUPBfuZmPGMBt" },
  ],
  desmotivació: [
    { id: 51, title: "Eye of the Tiger", artist: "Survivor", genre: "Rock", energy: 9, valence: 8, bpm: 109, helpsImprove: ["desmotivació"], spotifyId: "2HHtWyy5CgaQbC7XSoOb0e" },
    { id: 52, title: "Can't Stop the Feeling", artist: "Justin Timberlake", genre: "Pop", energy: 9, valence: 9, bpm: 113, helpsImprove: ["desmotivació"], spotifyId: "6habFhsOp2NvshLv26DqMb" },
    { id: 53, title: "Lose Yourself", artist: "Eminem", genre: "Rap", energy: 9, valence: 7, bpm: 86, helpsImprove: ["desmotivació"], spotifyId: "5Z01UMMf7V1o0MzF86s6WJ" },
    { id: 54, title: "Good as Hell", artist: "Lizzo", genre: "Pop", energy: 8, valence: 9, bpm: 96, helpsImprove: ["desmotivació"], spotifyId: "3Rzp1LjkNnSEwHPDMnEDCh" },
    { id: 55, title: "Stronger", artist: "Kanye West", genre: "Rap", energy: 8, valence: 7, bpm: 104, helpsImprove: ["desmotivació"], spotifyId: "0j2T0R9dR9qdJYsB7ciXhf" },
    { id: 56, title: "Shake It Off", artist: "Taylor Swift", genre: "Pop", energy: 8, valence: 9, bpm: 160, helpsImprove: ["desmotivació"], spotifyId: "5DSXn9ZEJdBMa3tP1LPALR" },
    { id: 57, title: "Titanium", artist: "David Guetta ft. Sia", genre: "Electrònica", energy: 8, valence: 7, bpm: 126, helpsImprove: ["desmotivació"], spotifyId: "0F0MA0ns3d5bMnSoXJQiDL" },
    { id: 58, title: "Thunder", artist: "Imagine Dragons", genre: "Rock", energy: 8, valence: 7, bpm: 168, helpsImprove: ["desmotivació"], spotifyId: "1zB4vmk8tFRmM9UULNzbLB" },
    { id: 59, title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", genre: "Pop", energy: 9, valence: 9, bpm: 115, helpsImprove: ["desmotivació"], spotifyId: "32OlwWuMpZ6b0aN2RZOeMS" },
    { id: 60, title: "Run the World", artist: "Beyoncé", genre: "Pop", energy: 9, valence: 8, bpm: 130, helpsImprove: ["desmotivació"], spotifyId: "4xPSQJKdEFuKCKlOeYVDzf" },
  ],
  fatiga: [
    { id: 61, title: "Retrograde", artist: "James Blake", genre: "Electrònica", energy: 3, valence: 5, bpm: 65, helpsImprove: ["fatiga"], spotifyId: "3oCVz3Jk4OoJKdxj0AYDij" },
    { id: 62, title: "Pink + White", artist: "Frank Ocean", genre: "Indie", energy: 5, valence: 7, bpm: 85, helpsImprove: ["fatiga"], spotifyId: "3xKsf9qdS1CyvXSMEid6g8" },
    { id: 63, title: "Bad Guy", artist: "Billie Eilish", genre: "Pop", energy: 5, valence: 6, bpm: 135, helpsImprove: ["fatiga"], spotifyId: "2Fxmhks0bxGSBdJ92vM42m" },
    { id: 64, title: "Electric Feel", artist: "MGMT", genre: "Indie", energy: 6, valence: 7, bpm: 103, helpsImprove: ["fatiga"], spotifyId: "3FtYbEfBqAlGO46NUDQSAt" },
    { id: 65, title: "Mr. Brightside", artist: "The Killers", genre: "Rock", energy: 8, valence: 7, bpm: 148, helpsImprove: ["fatiga"], spotifyId: "7d3qR4MNamrqkQD2bTLhVz" },
    { id: 66, title: "Dancing in the Moonlight", artist: "Toploader", genre: "Pop", energy: 7, valence: 9, bpm: 107, helpsImprove: ["fatiga"], spotifyId: "3uqqPmMqRxn2f0UkRGCi9q" },
    { id: 67, title: "Canned Heat", artist: "Jamiroquai", genre: "Electrònica", energy: 8, valence: 9, bpm: 117, helpsImprove: ["fatiga"], spotifyId: "1IRkTHjhBMbMUTMSMeQiJd" },
    { id: 68, title: "Semi-Charmed Life", artist: "Third Eye Blind", genre: "Rock", energy: 7, valence: 7, bpm: 142, helpsImprove: ["fatiga"], spotifyId: "6oNa6jLpqrGb46lGBbMfY8" },
    { id: 69, title: "Here Comes the Sun", artist: "The Beatles", genre: "Rock", energy: 5, valence: 8, bpm: 129, helpsImprove: ["fatiga", "estrès"], spotifyId: "6dGnYIeXmHdcikdzNNDMm2" },
    { id: 70, title: "Jumper", artist: "Third Eye Blind", genre: "Rock", energy: 6, valence: 6, bpm: 78, helpsImprove: ["fatiga"], spotifyId: "1I3PWTMB0xK2o5RVbkeyMk" },
  ],
  inseguretat: [
    { id: 71, title: "Fight Song", artist: "Rachel Platten", genre: "Pop", energy: 7, valence: 8, bpm: 78, helpsImprove: ["inseguretat"], spotifyId: "5JcgBSen7vBnDOB4YILYSE" },
    { id: 72, title: "Brave", artist: "Sara Bareilles", genre: "Pop", energy: 7, valence: 8, bpm: 100, helpsImprove: ["inseguretat"], spotifyId: "4xm9CdVl2d2BRuB1CKYLBE" },
    { id: 73, title: "Roar", artist: "Katy Perry", genre: "Pop", energy: 7, valence: 8, bpm: 90, helpsImprove: ["inseguretat"], spotifyId: "5jQI2r1RDBLSvumlyKy2yY" },
    { id: 74, title: "Born This Way", artist: "Lady Gaga", genre: "Pop", energy: 8, valence: 8, bpm: 124, helpsImprove: ["inseguretat"], spotifyId: "5jrdCoLpJSvHHorevXBATy" },
    { id: 75, title: "Beautiful", artist: "Christina Aguilera", genre: "Pop", energy: 5, valence: 7, bpm: 64, helpsImprove: ["inseguretat"], spotifyId: "2GiRPXbGLJV8d44nVdQQaI" },
    { id: 76, title: "Confident", artist: "Demi Lovato", genre: "Pop", energy: 8, valence: 8, bpm: 128, helpsImprove: ["inseguretat"], spotifyId: "3M1SFpLnq0fLs00sxsyvL3" },
    { id: 77, title: "Try", artist: "P!nk", genre: "Pop", energy: 6, valence: 7, bpm: 92, helpsImprove: ["inseguretat"], spotifyId: "3A0sNFqMKHHW9bJz0u8Ipk" },
    { id: 78, title: "Hall of Fame", artist: "The Script ft. will.i.am", genre: "Pop", energy: 7, valence: 8, bpm: 120, helpsImprove: ["inseguretat"], spotifyId: "3HEFbzD6tCjDQTjI2tfT93" },
    { id: 79, title: "Unwritten", artist: "Natasha Bedingfield", genre: "Pop", energy: 7, valence: 8, bpm: 112, helpsImprove: ["inseguretat"], spotifyId: "4MAlOFITuCVd1MuSuyATTd" },
    { id: 80, title: "Vienna", artist: "Billy Joel", genre: "Pop", energy: 4, valence: 6, bpm: 118, helpsImprove: ["inseguretat", "tristesa"], spotifyId: "4MhZnB1hmkJkN5sS6dEApc" },
  ],
  avorriment: [
    { id: 81, title: "Bohemian Rhapsody", artist: "Queen", genre: "Rock", energy: 7, valence: 6, bpm: 144, helpsImprove: ["avorriment"], spotifyId: "7tFiyTwD0nx5a1eklYtX2J" },
    { id: 82, title: "Dancing Queen", artist: "ABBA", genre: "Pop", energy: 8, valence: 9, bpm: 100, helpsImprove: ["avorriment"], spotifyId: "0GjEhVFGZW8afUYGChu3Rr" },
    { id: 83, title: "Take On Me", artist: "a-ha", genre: "Pop", energy: 7, valence: 8, bpm: 168, helpsImprove: ["avorriment"], spotifyId: "2WfaOiMkCvy7F5fcp2zZ8L" },
    { id: 84, title: "Don't Stop Me Now", artist: "Queen", genre: "Rock", energy: 9, valence: 9, bpm: 156, helpsImprove: ["avorriment"], spotifyId: "5T8EDUDqKcs6OSOwEsfqG7" },
    { id: 85, title: "September", artist: "Earth, Wind & Fire", genre: "Pop", energy: 9, valence: 9, bpm: 126, helpsImprove: ["avorriment"], spotifyId: "2grjqo0Frpf2okIBiifQKs" },
    { id: 86, title: "Happy", artist: "Pharrell Williams", genre: "Pop", energy: 8, valence: 9, bpm: 160, helpsImprove: ["avorriment"], spotifyId: "60nZcImufyMA1MKQY3dcCH" },
    { id: 87, title: "Walking on Sunshine", artist: "Katrina and the Waves", genre: "Pop", energy: 9, valence: 9, bpm: 104, helpsImprove: ["avorriment"], spotifyId: "05wIkteRwO7PBNzqdxTPFJ" },
    { id: 88, title: "Jump", artist: "Van Halen", genre: "Rock", energy: 9, valence: 8, bpm: 132, helpsImprove: ["avorriment"], spotifyId: "1xwJFbIfFXTiJ5RPYEoJZT" },
    { id: 89, title: "Girls Just Want to Have Fun", artist: "Cyndi Lauper", genre: "Pop", energy: 8, valence: 9, bpm: 120, helpsImprove: ["avorriment"], spotifyId: "5YEBMBBuRLnJYVRHDGGpbz" },
    { id: 90, title: "I Want to Break Free", artist: "Queen", genre: "Rock", energy: 7, valence: 7, bpm: 88, helpsImprove: ["avorriment"], spotifyId: "5eIDxmWNJRGZFPFjuYhbzj" },
  ],
  nostàlgia: [
    { id: 91, title: "Fast Car", artist: "Tracy Chapman", genre: "Pop", energy: 5, valence: 6, bpm: 100, helpsImprove: ["nostàlgia"], spotifyId: "2icqR5XpNJBdvFcnKAhU6x" },
    { id: 92, title: "The Sound of Silence", artist: "Simon & Garfunkel", genre: "Indie", energy: 3, valence: 5, bpm: 95, helpsImprove: ["nostàlgia"], spotifyId: "3YfS47QufnLDFA71FUsgCt" },
    { id: 93, title: "Landslide", artist: "Fleetwood Mac", genre: "Rock", energy: 3, valence: 6, bpm: 76, helpsImprove: ["nostàlgia"], spotifyId: "5ihS6UUlyQAfmp48eSkxuQ" },
    { id: 94, title: "Dreams", artist: "Fleetwood Mac", genre: "Rock", energy: 5, valence: 7, bpm: 120, helpsImprove: ["nostàlgia"], spotifyId: "0ofHAoxe9vBkTCp2UQIavz" },
    { id: 95, title: "Africa", artist: "Toto", genre: "Rock", energy: 6, valence: 7, bpm: 92, helpsImprove: ["nostàlgia"], spotifyId: "2374M0fQpWi3dLnB54qaLX" },
    { id: 96, title: "More Than a Feeling", artist: "Boston", genre: "Rock", energy: 7, valence: 7, bpm: 113, helpsImprove: ["nostàlgia"], spotifyId: "3HLfWRSCWfuPL9iSFvFQvv" },
    { id: 97, title: "Summer of 69", artist: "Bryan Adams", genre: "Rock", energy: 7, valence: 8, bpm: 136, helpsImprove: ["nostàlgia"], spotifyId: "4sFmOhMxjolFiMroTbkrPe" },
    { id: 98, title: "Yesterday", artist: "The Beatles", genre: "Rock", energy: 3, valence: 5, bpm: 96, helpsImprove: ["nostàlgia", "tristesa"], spotifyId: "3BQHpFgAp4l80e1XslIjNI" },
    { id: 99, title: "Sweet Home Alabama", artist: "Lynyrd Skynyrd", genre: "Rock", energy: 7, valence: 8, bpm: 98, helpsImprove: ["nostàlgia"], spotifyId: "7w2Kp5wnQ7vFjwFkNXQ0bH" },
    { id: 100, title: "Comfortably Numb", artist: "Pink Floyd", genre: "Rock", energy: 5, valence: 5, bpm: 63, helpsImprove: ["nostàlgia"], spotifyId: "74RHpUELzyidVeG0PGYPEW" },
  ],
};

// URL helpers
const getSpotifyEmbedUrl = (id) => `https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0`;
const getSpotifyOpenUrl = (id) => `https://open.spotify.com/track/${id}`;
const getYouTubeMusicUrl = (t, a) => `https://music.youtube.com/search?q=${encodeURIComponent(`${t} ${a}`)}`;
const getAppleMusicUrl = (t, a) => `https://music.apple.com/search?term=${encodeURIComponent(`${t} ${a}`)}`;

const EMOTIONS = [
  { id: "tristesa", label: "Tristesa", emoji: "🌧", color: "#8B9DC3", desc: "Em sento trist/a" },
  { id: "ansietat", label: "Ansietat", emoji: "🌀", color: "#B5A4D4", desc: "Em sento ansiós/a" },
  { id: "estrès", label: "Estrès", emoji: "⚡", color: "#D4A4A4", desc: "Em sento estressat/da" },
  { id: "enuig", label: "Enuig", emoji: "🔥", color: "#D4885C", desc: "Em sento enfadat/da" },
  { id: "soledat", label: "Soledat", emoji: "🌙", color: "#7BA7BC", desc: "Em sento sol/a" },
  { id: "desmotivació", label: "Desmotivació", emoji: "🍂", color: "#B5C4A4", desc: "Em sento desmotivat/da" },
  { id: "fatiga", label: "Fatiga", emoji: "💤", color: "#A4B5C4", desc: "Em sento cansat/da" },
  { id: "inseguretat", label: "Inseguretat", emoji: "🫧", color: "#C4A4BC", desc: "Em sento insegur/a" },
  { id: "avorriment", label: "Avorriment", emoji: "☁️", color: "#B0B0B0", desc: "Em sento avorrit/da" },
  { id: "nostàlgia", label: "Nostàlgia", emoji: "🌅", color: "#D4BC8C", desc: "Em sento nostàlgic/a" },
];
const INTENSITIES = [
  { id: "baixa", label: "Baixa", desc: "Una mica", value: 1 },
  { id: "mitjana", label: "Mitjana", desc: "Força present", value: 2 },
  { id: "alta", label: "Alta", desc: "Molt intens", value: 3 },
];
const DESIRED_MOODS = [
  { id: "feliç", label: "Feliç", emoji: "☀️", energyTarget: 7, valenceTarget: 9 },
  { id: "relaxat", label: "Relaxat", emoji: "🌊", energyTarget: 3, valenceTarget: 7 },
  { id: "motivat", label: "Motivat", emoji: "🚀", energyTarget: 8, valenceTarget: 8 },
  { id: "energètic", label: "Energètic", emoji: "⚡", energyTarget: 9, valenceTarget: 7 },
  { id: "concentrat", label: "Concentrat", emoji: "🎯", energyTarget: 5, valenceTarget: 6 },
  { id: "en pau", label: "En pau", emoji: "🍃", energyTarget: 2, valenceTarget: 8 },
];
const GENRES = ["Pop", "Rock", "Indie", "Electrònica", "Lo-fi", "Clàssica", "Rap", "Jazz"];
const PLATFORMS = [
  { id: "spotify", label: "Spotify", color: "#1DB954", bg: "#1DB95422", icon: "S", badge: "EMBED" },
  { id: "youtube", label: "YouTube Music", color: "#FF0000", bg: "#FF000018", icon: "▶", badge: "LINK" },
  { id: "apple", label: "Apple Music", color: "#FA233B", bg: "#FA233B18", icon: "♪", badge: "LINK" },
];

function getGradualTransition(currentEmotion, desiredMood, intensity, genre) {
  const allSongs = Object.values(SONG_DB).flat();
  const emotionSongs = SONG_DB[currentEmotion] || [];
  const desired = DESIRED_MOODS.find(m => m.id === desiredMood);
  if (!desired) return [];
  const intensityVal = INTENSITIES.find(i => i.id === intensity)?.value || 2;
  const steps = intensityVal === 3 ? 3 : intensityVal === 2 ? 2 : 1;
  const baseEnergy = emotionSongs.reduce((a, s) => a + s.energy, 0) / (emotionSongs.length || 1);
  const baseValence = emotionSongs.reduce((a, s) => a + s.valence, 0) / (emotionSongs.length || 1);
  const playlist = [], used = new Set();
  for (let step = 0; step <= steps; step++) {
    const ratio = steps === 0 ? 1 : step / steps;
    const tE = baseEnergy + (desired.energyTarget - baseEnergy) * ratio;
    const tV = baseValence + (desired.valenceTarget - baseValence) * ratio;
    let pool = step === 0 ? emotionSongs : allSongs;
    if (genre && genre !== "Tots") {
      const f = pool.filter(s => s.genre === genre);
      if (f.length >= 2) pool = f;
    }
    pool.filter(s => !used.has(s.id))
      .map(s => ({ ...s, score: -Math.abs(s.energy - tE) - Math.abs(s.valence - tV), stepLabel: step === 0 ? "Punt de partida" : step === steps ? "Estat desitjat" : `Transició ${step}` }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .forEach(s => { used.add(s.id); playlist.push(s); });
  }
  return playlist;
}

const feedbackStore = {};

function ParticlesBg({ darkMode }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d");
    c.width = c.offsetWidth; c.height = c.offsetHeight;
    const pts = Array.from({ length: 40 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 3 + 1, dx: (Math.random() - 0.5) * 0.4, dy: (Math.random() - 0.5) * 0.4, a: Math.random() * 0.4 + 0.1 }));
    let raf;
    const draw = () => { ctx.clearRect(0, 0, c.width, c.height); pts.forEach(p => { p.x += p.dx; p.y += p.dy; if (p.x < 0 || p.x > c.width) p.dx *= -1; if (p.y < 0 || p.y > c.height) p.dy *= -1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = darkMode ? `rgba(180,200,255,${p.a})` : `rgba(100,130,200,${p.a})`; ctx.fill(); }); raf = requestAnimationFrame(draw); };
    draw(); return () => cancelAnimationFrame(raf);
  }, [darkMode]);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

function Dots({ value }) {
  return <div style={{ display: "flex", gap: 2 }}>{Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i < value ? "var(--accent)" : "var(--track)" }} />)}</div>;
}

function StepDots({ current, total }) {
  return <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 32 }}>{Array.from({ length: total }).map((_, i) => <div key={i} style={{ width: i === current ? 28 : 8, height: 8, borderRadius: 4, transition: "all 0.4s", background: i === current ? "var(--accent)" : i < current ? "var(--accent-muted)" : "var(--track)" }} />)}</div>;
}

function SpotifyEmbed({ song }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginTop: 10 }}>
      {!open
        ? <button onClick={() => setOpen(true)} style={{ background: "#1DB95422", border: "1px solid #1DB95455", borderRadius: 20, padding: "7px 16px", fontSize: 12, color: "#1DB954", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 7, transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = "#1DB95440"} onMouseLeave={e => e.currentTarget.style.background = "#1DB95422"}>
            <span>▶</span> Escolta a Spotify
          </button>
        : <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid #1DB95433" }}>
            <iframe src={getSpotifyEmbedUrl(song.spotifyId)} width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" style={{ display: "block", borderRadius: "14px 14px 0 0" }} title={`${song.title} - ${song.artist}`} />
            <button onClick={() => setOpen(false)} style={{ width: "100%", background: "#1DB95411", border: "none", borderTop: "1px solid #1DB95422", padding: "6px", fontSize: 11, color: "#1DB954", cursor: "pointer" }}>Amaga el player ↑</button>
          </div>
      }
    </div>
  );
}

function LinkBtn({ href, color, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 5, background: `${color}18`, border: `1px solid ${color}44`, borderRadius: 20, padding: "6px 14px", fontSize: 12, color, textDecoration: "none", fontWeight: 600, transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = `${color}33`} onMouseLeave={e => e.currentTarget.style.background = `${color}18`}>{children}</a>;
}

function SongCard({ song, index, onFeedback, feedbackGiven, platform, darkMode }) {
  const colors = ["#8B9DC3", "#A8BDCF", "#90B898", "#7EC8A0"];
  const color = colors[index % colors.length];
  return (
    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 20, padding: "20px 22px", marginBottom: 14, position: "relative", overflow: "hidden", transition: "transform 0.2s" }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: color, borderRadius: "4px 0 0 4px" }} />
      <div style={{ paddingLeft: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
          <div>
            <span style={{ fontSize: 10, fontWeight: 700, color, background: `${color}22`, padding: "2px 8px", borderRadius: 20, letterSpacing: "0.05em", textTransform: "uppercase" }}>{song.stepLabel}</span>
            <div style={{ fontSize: 17, fontWeight: 700, color: "var(--text)", marginTop: 6 }}>{song.title}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{song.artist}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <span style={{ fontSize: 11, background: "var(--pill)", color: "var(--muted)", padding: "3px 10px", borderRadius: 20 }}>{song.genre}</span>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>{song.bpm} BPM</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, marginBottom: 12, flexWrap: "wrap" }}>
          <div><div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4, letterSpacing: "0.04em" }}>ENERGIA</div><Dots value={song.energy} /></div>
          <div><div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4, letterSpacing: "0.04em" }}>VALÈNCIA</div><Dots value={song.valence} /></div>
        </div>

        {/* Platform integration */}
        {platform === "spotify" && song.spotifyId && <SpotifyEmbed song={song} />}
        {platform === "spotify" && song.spotifyId && (
          <div style={{ marginTop: 8 }}>
            <LinkBtn href={getSpotifyOpenUrl(song.spotifyId)} color="#1DB954">↗ Obrir a Spotify</LinkBtn>
          </div>
        )}
        {platform === "youtube" && (
          <div style={{ marginTop: 10 }}>
            <LinkBtn href={getYouTubeMusicUrl(song.title, song.artist)} color="#FF0000">↗ Cercar a YouTube Music</LinkBtn>
          </div>
        )}
        {platform === "apple" && (
          <div style={{ marginTop: 10 }}>
            <LinkBtn href={getAppleMusicUrl(song.title, song.artist)} color="#FA233B">↗ Cercar a Apple Music</LinkBtn>
          </div>
        )}

        {/* Feedback */}
        <div style={{ marginTop: 14, borderTop: "1px solid var(--border)", paddingTop: 12 }}>
          {!feedbackGiven
            ? <div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>T'ha ajudat aquesta cançó?</div>
                <div style={{ display: "flex", gap: 8 }}>
                  {[["Sí", "✓", "#7EC8A0"], ["Una mica", "~", "#D4BC8C"], ["No", "✗", "#D4888C"]].map(([l, ic, c]) => (
                    <button key={l} onClick={() => onFeedback(song.id, l)} style={{ background: `${c}22`, border: `1px solid ${c}55`, borderRadius: 20, padding: "5px 14px", fontSize: 12, color: c, cursor: "pointer", fontWeight: 600 }} onMouseEnter={e => e.currentTarget.style.background = `${c}44`} onMouseLeave={e => e.currentTarget.style.background = `${c}22`}>{ic} {l}</button>
                  ))}
                </div>
              </div>
            : <div style={{ fontSize: 12, color: "#7EC8A0", fontWeight: 600 }}>✓ Feedback guardat — gràcies!</div>
          }
        </div>
      </div>
    </div>
  );
}

function PlatformPicker({ selected, onSelect, showNote = true }) {
  return (
    <div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {PLATFORMS.map(p => (
          <button key={p.id} onClick={() => onSelect(p.id)} style={{ background: selected === p.id ? p.bg : "var(--pill)", border: `1.5px solid ${selected === p.id ? p.color : "var(--border)"}`, borderRadius: 20, padding: "8px 16px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer", transition: "all 0.2s", color: selected === p.id ? p.color : "var(--muted)", fontSize: 13, fontWeight: 700 }}>
            <span style={{ fontWeight: 900 }}>{p.icon}</span>
            {p.label}
            <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 8, background: selected === p.id ? `${p.color}33` : "var(--track)", color: selected === p.id ? p.color : "var(--muted)" }}>{p.badge}</span>
          </button>
        ))}
      </div>
      {showNote && (
        <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 10, lineHeight: 1.6 }}>
          {selected === "spotify" && "🎵 Spotify: Player embed integrat directament (necessites compte Spotify per escoltar)."}
          {selected === "youtube" && "▶ YouTube Music: Els links obren la cerca directa a YouTube Music al teu navegador."}
          {selected === "apple" && "♪ Apple Music: Els links obren la cerca a Apple Music al teu navegador."}
        </p>
      )}
    </div>
  );
}

export default function MoodMusic() {
  const [dark, setDark] = useState(false);
  const [screen, setScreen] = useState("home");
  const [mood, setMood] = useState(null);
  const [intensity, setIntensity] = useState(null);
  const [desired, setDesired] = useState(null);
  const [genre, setGenre] = useState("Tots");
  const [platform, setPlatform] = useState("spotify");
  const [playlist, setPlaylist] = useState([]);
  const [feedbacks, setFeedbacks] = useState({});
  const [insight, setInsight] = useState("");
  const [insightLoading, setInsightLoading] = useState(false);
  const [animIn, setAnimIn] = useState(true);

  const t = {
    "--bg": dark ? "#12141A" : "#F4F7FA",
    "--bg2": dark ? "#1A1D26" : "#FFFFFF",
    "--card": dark ? "#1E2130" : "#FFFFFF",
    "--text": dark ? "#E8EDF5" : "#1A2035",
    "--muted": dark ? "#7A8499" : "#7A8499",
    "--border": dark ? "#2A2F42" : "#E4EAF0",
    "--accent": "#6B8ED4",
    "--accent-muted": dark ? "#3A4D7A" : "#BFD0F0",
    "--pill": dark ? "#252A3A" : "#EEF2FA",
    "--track": dark ? "#252A3A" : "#E4EAF0",
  };

  const go = (to) => { setAnimIn(false); setTimeout(() => { setScreen(to); setAnimIn(true); }, 180); };

  const generate = () => {
    const p = getGradualTransition(mood, desired, intensity, genre);
    setPlaylist(p); go("results"); fetchInsight(p);
  };

  const fetchInsight = async (p) => {
    if (!p.length) return;
    setInsightLoading(true);
    try {
      const em = EMOTIONS.find(e => e.id === mood);
      const dm = DESIRED_MOODS.find(m => m.id === desired);
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: `Ets un terapeuta musical empàtic que parla en català. L'usuari se sent "${em?.label}" amb intensitat "${intensity}" i vol arribar a estar "${dm?.label}". La playlist recomanada és: ${p.map(s => `${s.title} - ${s.artist}`).join(", ")}. Escriu UN paràgraf curt (3-4 frases) i càlid explicant per què aquesta progressió musical l'ajudarà a transitar emocionalment. Sigues amable, directe i esperançador.` }] })
      });
      const data = await res.json();
      setInsight(data.content?.map(c => c.text).join("") || "");
    } catch { setInsight("Aquesta selecció musical t'acompanyarà suaument en la teva transició emocional."); }
    setInsightLoading(false);
  };

  const cssVars = Object.entries(t).map(([k, v]) => `${k}:${v}`).join(";");

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)", fontFamily: "'Georgia','Times New Roman',serif", transition: "background 0.4s, color 0.4s" }}>
      <style>{`:root{${cssVars}}*{box-sizing:border-box;margin:0;padding:0}button{font-family:inherit}@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@keyframes pulse{0%,100%{opacity:.6}50%{opacity:1}}.ain{animation:fadeUp .35s ease forwards}.aout{opacity:0;transition:opacity .18s}::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}`}</style>

      {/* Header */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "var(--bg2)", borderBottom: "1px solid var(--border)", padding: "13px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div onClick={() => { setMood(null); setIntensity(null); setDesired(null); setGenre("Tots"); setPlaylist([]); setInsight(""); go("home"); }} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#6B8ED4,#A48ED4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎵</div>
          <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>MoodMusic</span>
        </div>
        <button onClick={() => setDark(d => !d)} style={{ background: "var(--pill)", border: "1px solid var(--border)", borderRadius: 20, padding: "6px 14px", fontSize: 13, color: "var(--muted)", cursor: "pointer" }}>{dark ? "☀️ Clar" : "🌙 Fosc"}</button>
      </div>

      <div style={{ paddingTop: 70, minHeight: "100vh" }}>
        <div className={animIn ? "ain" : "aout"} style={{ maxWidth: 680, margin: "0 auto", padding: "40px 20px" }}>

          {/* HOME */}
          {screen === "home" && (
            <div style={{ textAlign: "center" }}>
              <div style={{ position: "relative", height: 210, marginBottom: 30, borderRadius: 24, overflow: "hidden", background: "var(--card)", border: "1px solid var(--border)" }}>
                <ParticlesBg darkMode={dark} />
                <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: 20 }}>
                  <div style={{ fontSize: 44, marginBottom: 10 }}>🎵</div>
                  <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.2 }}>Música per al teu estat d'ànim</h1>
                  <p style={{ fontSize: 14, color: "var(--muted)", marginTop: 8, maxWidth: 360 }}>Cançons que t'acompanyen en la teva transició emocional.</p>
                </div>
              </div>

              {/* Platform badges */}
              <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 28, flexWrap: "wrap" }}>
                {[["#1DB954", "S", "Spotify", "Player embed"], ["#FF0000", "▶", "YouTube Music", "Link directe"], ["#FA233B", "♪", "Apple Music", "Link directe"]].map(([col, ic, name, badge]) => (
                  <div key={name} style={{ display: "flex", alignItems: "center", gap: 6, background: `${col}14`, border: `1px solid ${col}30`, borderRadius: 20, padding: "6px 14px" }}>
                    <span style={{ fontWeight: 900, color: col, fontSize: 13 }}>{ic}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>{name}</span>
                    <span style={{ fontSize: 10, color: "var(--muted)" }}>{badge}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 34 }}>
                {[["🧠", "Intel·ligent", "Transicions progressives adaptades"], ["💚", "Empàtic", "Comprèn el teu estat emocional"], ["🎧", "Integrat", "Spotify embed + YouTube + Apple"]].map(([em, ti, de]) => (
                  <div key={ti} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, padding: "16px 12px", textAlign: "center" }}>
                    <div style={{ fontSize: 22, marginBottom: 7 }}>{em}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", marginBottom: 5 }}>{ti}</div>
                    <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.5 }}>{de}</div>
                  </div>
                ))}
              </div>

              <button onClick={() => go("mood")} style={{ background: "linear-gradient(135deg,#6B8ED4,#A48ED4)", color: "#fff", border: "none", borderRadius: 28, padding: "15px 46px", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 28px rgba(107,142,212,.35)", transition: "transform .2s, box-shadow .2s" }} onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 12px 38px rgba(107,142,212,.5)"; }} onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(107,142,212,.35)"; }}>
                Comença ara ✨
              </button>
            </div>
          )}

          {/* MOOD */}
          {screen === "mood" && (
            <div>
              <StepDots current={0} total={4} />
              <h2 style={{ fontSize: 24, fontWeight: 800, textAlign: "center", marginBottom: 6 }}>Com et sents ara?</h2>
              <p style={{ fontSize: 14, color: "var(--muted)", textAlign: "center", marginBottom: 26 }}>Tria l'emoció que millor et descriu</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {EMOTIONS.map(em => (
                  <button key={em.id} onClick={() => { setMood(em.id); go("intensity"); }} style={{ background: "var(--card)", border: "1.5px solid var(--border)", borderRadius: 18, padding: "15px 18px", display: "flex", alignItems: "center", gap: 13, cursor: "pointer", transition: "all .2s", textAlign: "left" }} onMouseEnter={e => { e.currentTarget.style.background = `${em.color}22`; e.currentTarget.style.borderColor = em.color; }} onMouseLeave={e => { e.currentTarget.style.background = "var(--card)"; e.currentTarget.style.borderColor = "var(--border)"; }}>
                    <span style={{ fontSize: 26 }}>{em.emoji}</span>
                    <div><div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{em.label}</div><div style={{ fontSize: 11, color: "var(--muted)" }}>{em.desc}</div></div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* INTENSITY */}
          {screen === "intensity" && (
            <div>
              <StepDots current={1} total={4} />
              <button onClick={() => go("mood")} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 13, marginBottom: 18 }}>← Torna</button>
              <h2 style={{ fontSize: 24, fontWeight: 800, textAlign: "center", marginBottom: 6 }}>Quina intensitat?</h2>
              <p style={{ fontSize: 14, color: "var(--muted)", textAlign: "center", marginBottom: 26 }}>Et sents <strong style={{ color: "var(--text)" }}>{EMOTIONS.find(e => e.id === mood)?.label}</strong>... amb quina força?</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {INTENSITIES.map(int => (
                  <button key={int.id} onClick={() => { setIntensity(int.id); go("desired"); }} style={{ background: "var(--card)", border: "1.5px solid var(--border)", borderRadius: 18, padding: "19px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", transition: "all .2s" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.background = "var(--accent-muted)"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "var(--card)"; }}>
                    <div><div style={{ fontSize: 16, fontWeight: 700, color: "var(--text)" }}>{int.label}</div><div style={{ fontSize: 12, color: "var(--muted)" }}>{int.desc}</div></div>
                    <div style={{ display: "flex", gap: 4 }}>{Array.from({ length: 3 }).map((_, i) => <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: i < int.value ? "var(--accent)" : "var(--track)" }} />)}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DESIRED + OPTIONS */}
          {screen === "desired" && (
            <div>
              <StepDots current={2} total={4} />
              <button onClick={() => go("intensity")} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 13, marginBottom: 18 }}>← Torna</button>
              <h2 style={{ fontSize: 24, fontWeight: 800, textAlign: "center", marginBottom: 6 }}>On vols arribar?</h2>
              <p style={{ fontSize: 14, color: "var(--muted)", textAlign: "center", marginBottom: 24 }}>Tria l'estat emocional objectiu</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 22 }}>
                {DESIRED_MOODS.map(dm => (
                  <button key={dm.id} onClick={() => setDesired(dm.id)} style={{ background: desired === dm.id ? "var(--accent-muted)" : "var(--card)", border: `1.5px solid ${desired === dm.id ? "var(--accent)" : "var(--border)"}`, borderRadius: 18, padding: "16px 10px", display: "flex", flexDirection: "column", alignItems: "center", gap: 7, cursor: "pointer", transition: "all .2s" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; }} onMouseLeave={e => { if (desired !== dm.id) e.currentTarget.style.borderColor = "var(--border)"; }}>
                    <span style={{ fontSize: 24 }}>{dm.emoji}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>{dm.label}</span>
                  </button>
                ))}
              </div>

              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 9, fontWeight: 600, letterSpacing: "0.04em" }}>GÈNERE MUSICAL</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["Tots", ...GENRES].map(g => <button key={g} onClick={() => setGenre(g)} style={{ background: genre === g ? "var(--accent)" : "var(--card)", color: genre === g ? "#fff" : "var(--muted)", border: `1px solid ${genre === g ? "var(--accent)" : "var(--border)"}`, borderRadius: 20, padding: "5px 13px", fontSize: 12, cursor: "pointer", transition: "all .2s" }}>{g}</button>)}
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 9, fontWeight: 600, letterSpacing: "0.04em" }}>PLATAFORMA DE MÚSICA</p>
                <PlatformPicker selected={platform} onSelect={setPlatform} />
              </div>

              <button onClick={generate} disabled={!desired} style={{ width: "100%", background: desired ? "linear-gradient(135deg,#6B8ED4,#A48ED4)" : "var(--track)", color: desired ? "#fff" : "var(--muted)", border: "none", borderRadius: 24, padding: "15px", fontSize: 16, fontWeight: 700, cursor: desired ? "pointer" : "not-allowed", transition: "all .3s" }}>
                Genera la meva playlist ✨
              </button>
            </div>
          )}

          {/* RESULTS */}
          {screen === "results" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                <button onClick={() => go("desired")} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 13 }}>← Torna</button>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: 21, fontWeight: 800 }}>La teva playlist</h2>
                  <p style={{ fontSize: 13, color: "var(--muted)" }}>{EMOTIONS.find(e => e.id === mood)?.emoji} {EMOTIONS.find(e => e.id === mood)?.label} → {DESIRED_MOODS.find(m => m.id === desired)?.emoji} {DESIRED_MOODS.find(m => m.id === desired)?.label}</p>
                </div>
              </div>

              {/* AI Insight */}
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 20, padding: "16px 20px", marginBottom: 18, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg,#6B8ED4,#A48ED4,#D48EA4)" }} />
                <div style={{ fontSize: 11, color: "var(--accent)", fontWeight: 700, letterSpacing: "0.08em", marginBottom: 7 }}>✦ INSIGHT DE LA IA</div>
                {insightLoading
                  ? <div style={{ display: "flex", gap: 6, alignItems: "center" }}>{[0,1,2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", animation: `pulse 1.2s ${i*.2}s infinite` }} />)}<span style={{ fontSize: 13, color: "var(--muted)", marginLeft: 4 }}>Generant insight...</span></div>
                  : <p style={{ fontSize: 14, lineHeight: 1.7 }}>{insight}</p>
                }
              </div>

              {/* Platform picker in results */}
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 18, padding: "16px 20px", marginBottom: 18 }}>
                <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, letterSpacing: "0.06em", marginBottom: 11 }}>ESCOLTA A</div>
                <PlatformPicker selected={platform} onSelect={setPlatform} />
              </div>

              {playlist.map((song, i) => <SongCard key={song.id} song={song} index={i} onFeedback={(id, fb) => { feedbackStore[id] = fb; setFeedbacks(p => ({...p, [id]: fb})); }} feedbackGiven={feedbacks[song.id]} platform={platform} darkMode={dark} />)}

              <div style={{ marginTop: 26, display: "flex", gap: 12 }}>
                <button onClick={() => { setMood(null); setIntensity(null); setDesired(null); setGenre("Tots"); setPlaylist([]); setInsight(""); go("home"); }} style={{ flex: 1, background: "var(--card)", border: "1px solid var(--border)", borderRadius: 20, padding: "12px", fontSize: 14, fontWeight: 600, color: "var(--text)", cursor: "pointer" }}>Inici</button>
                <button onClick={() => go("mood")} style={{ flex: 1, background: "linear-gradient(135deg,#6B8ED4,#A48ED4)", border: "none", borderRadius: 20, padding: "12px", fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer" }}>Nova sessió ✨</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
