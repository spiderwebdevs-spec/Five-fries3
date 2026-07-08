/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReviewItem } from '../types';

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-genuine-1',
    author: 'Syed Mohammad Abdul Rauf',
    rating: 5,
    text: 'One of the better value-for-money options for fries. Also one of the better tasting ones too.',
    date: '3 weeks ago',
    isLocalGuide: true
  },
  {
    id: 'rev-genuine-5',
    author: 'Sarah Dawood',
    rating: 4,
    text: 'Possibly the best loaded fries to go! The best ones are Dynamite and Dragon. So good. Staff and service are good. The shop is right next to a dumpster which I find a bit gross. But other than that it\'s great.',
    date: '4 months ago',
    isLocalGuide: true
  },
  {
    id: 'rev-genuine-6',
    author: 'Khawar Azeem',
    rating: 4,
    text: 'I visited Five Fries, located at Lalik Chowk in DHA Lahore.',
    date: '4 months ago',
    isLocalGuide: true
  },
  {
    id: 'rev-genuine-7',
    author: 'Abubakar Sheikh',
    rating: 5,
    text: 'Five Fries makes me drive 10km every few days just to get their fries. Last I was this crazy was 2 decades ago when new OPTP opened in Liberty. Five Fries is revolutionary, I’m in Love with their fries.',
    date: '5 months ago',
    isLocalGuide: false,
    reply: 'We really appreciate your feedback & visit to Five Fries. Allah Pak bless you'
  },
  {
    id: 'rev-genuine-8',
    author: 'Waqas Khan',
    rating: 5,
    text: 'Combination of masala fries and sauce was outstanding love this place',
    date: '5 months ago',
    isLocalGuide: false
  },
  {
    id: 'rev-genuine-9',
    author: 'Muhammad Haseeb Ul Hassan',
    rating: 5,
    text: 'Excellent taste. Amjad served us the food. Service was great. Must visit spot in Lahore.',
    date: '5 months ago',
    isLocalGuide: false
  },
  {
    id: 'rev-genuine-10',
    author: 'Sadia Khan',
    rating: 5,
    text: 'Excellent fries! I’d call it heaven for fries lovers since their masala spicy fries remind me of my great Karachi k fries. (Guess I’m missing Karachi). Well we ordered loaded fries with dynamite sauce, I believe and along that some drinks, it was fantastic.',
    date: '6 months ago',
    isLocalGuide: true,
    reply: 'We really appreciate your feedback & thankful'
  },
  {
    id: 'rev-genuine-11',
    author: 'Umair Rafiq',
    rating: 5,
    text: 'Great spot for a quick snack. I had the popcorn fries, and they were delicious. The fries were covered in a crispy batter, and the combination of sauces was on point.',
    date: '6 months ago',
    isLocalGuide: true,
    reply: 'We really appreciate your feedback thankfu'
  },
  {
    id: 'rev-genuine-12',
    author: 'asharib shahid',
    rating: 4,
    text: 'Five Fries is a great spot for anyone who loves loaded fries and bold flavors. I tried their large fries with different combinations of chicken, sauces, and masalas, and each one offered a completely unique taste. Every combination felt like a new experience—rich, flavorful, and truly a treat for the taste buds. The portions are generous, and the quality of the toppings really stands out. Their prices are slightly on the higher side compared to what I expected, but the taste and variety still make it worthwhile if you enjoy flavorful fries. Although they don’t have any seating, the setup is simple and convenient. You can take your food away or enjoy it while sitting in your car in the parking area right in front of their stall. Overall, Five Fries is definitely worth trying for its creative combinations and consistently good taste, even if the prices are a bit higher than expected.',
    date: '7 months ago',
    isLocalGuide: true,
    reply: 'We really appreciate your feedback thankful'
  },
  {
    id: 'rev-genuine-13',
    author: 'AHSAN ALI REHMANI',
    rating: 5,
    text: 'So me and my friend grabbed a regular fries from Five Fries, and we paired it with the Crazy Dynamite sauce. Gotta say, the fries were crispy and fresh, nothing fancy but definitely hit the spot. The Crazy Dynamite sauce added a nice kick with the perfect amount of tanginess and heat.',
    date: '7 months ago',
    isLocalGuide: true,
    reply: 'We really appreciate your feedback thankful 🙏'
  },
  {
    id: 'rev-genuine-16',
    author: 'Bilal Baig',
    rating: 4,
    text: 'I\'ll keep it short. The price and quantity of the fries are between good and acceptable. I had them with Mayo and asked them to give me a dip instead. The taste of their Mayo is very good its somewhat very similar to OPTP garlic mayo. Portion-wise it could be improved but solid taste.',
    date: '10 months ago',
    isLocalGuide: true,
    reply: 'We really appreciate your feedback and we shall definitely work on your concern'
  },
  {
    id: 'rev-genuine-17',
    author: 'Khizar Hayat',
    rating: 5,
    text: 'Great taste! I ordered simple fries just to test, and the staff kindly added complimentary garlic mayo. The fries were perfectly crispy on the outside with a soft, boiled potato-like texture inside. Really enjoyed it!',
    date: '11 months ago',
    isLocalGuide: true,
    reply: 'Thankful 🙏'
  },
  {
    id: 'rev-genuine-18',
    author: 'Anas Sabir',
    rating: 5,
    text: 'This is something new in the market in regards to fries, they have a limited menu which is good because they can maintain the quality. The prices are affordable considering they are situated in the middle of DHA market. Definitely recommend',
    date: '11 months ago',
    isLocalGuide: true
  }
];

export const RATING_STATS = {
  average: 4.7,
  totalReviews: 13,
  breakdown: [
    { stars: 5, percentage: 69 },
    { stars: 4, percentage: 31 },
    { stars: 3, percentage: 0 },
    { stars: 2, percentage: 0 },
    { stars: 1, percentage: 0 }
  ]
};
